import './style.css';
import type { Country } from './countries';
import {
  REGIONS, buildQuestions, createRound, lengthOptions, percent, poolFor, resolveLength,
  type Question, type Region,
} from './quiz';
import { createStore } from './storage';

const REGION_NAMES: Record<Region, string> = {
  world: 'Egész világ',
  africa: 'Afrika',
  asia: 'Ázsia',
  europe: 'Európa',
  northAmerica: 'Észak-Amerika',
  southAmerica: 'Dél-Amerika',
  oceania: 'Óceánia',
};
const NEXT_DELAY = 1000;
const STRIP_FLAGS = 5;

const app = document.querySelector<HTMLElement>('#app')!;

const store = createStore({
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
});

const flagUrl = (country: Country) => `${import.meta.env.BASE_URL}flags/${country.code}.svg`;

function show(screen: string, html: string) {
  app.className = screen;
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

const find = <T extends HTMLElement>(selector: string) => app.querySelector<T>(selector)!;

function showStart() {
  const settings = store.settings();
  const available = () => lengthOptions(poolFor(settings.region).length);
  const length = () => resolveLength(settings.length, available());

  show('start', `
    <header>
      <h1>Zászlókvíz</h1>
      <div class="strip" aria-hidden="true"></div>
    </header>
    <form>
      <fieldset>
        <legend>Honnan jöjjenek a zászlók?</legend>
        <div class="regions">
          ${REGIONS.map((region) => `
            <label class="choice">
              <input type="radio" name="region" value="${region}" ${region === settings.region ? 'checked' : ''}>
              <span>${REGION_NAMES[region]}</span>
            </label>`).join('')}
        </div>
      </fieldset>
      <fieldset>
        <legend>Hány zászló legyen?</legend>
        <div class="lengths"></div>
      </fieldset>
      <div class="bottom">
        <p class="best" aria-live="polite"></p>
        <button class="primary">Kezdés</button>
      </div>
    </form>`);

  const updateStrip = () => {
    find('.strip').innerHTML = createRound(settings.region, STRIP_FLAGS)
      .map((q) => `<img src="${flagUrl(q.answer)}" alt="">`).join('');
  };
  const updateLengths = () => {
    const poolSize = poolFor(settings.region).length;
    find('.lengths').innerHTML = available().map((option) => `
      <label class="choice">
        <input type="radio" name="length" value="${option}" ${option === length() ? 'checked' : ''}>
        <span>${option === poolSize ? `Mind a ${option}` : option}</span>
      </label>`).join('');
  };
  const updateBest = () => {
    const best = store.best(settings.region, length());
    find('.best').textContent = best === null ? 'Itt még nincs rekordod.' : `Rekordod: ${best}%`;
  };

  const form = find<HTMLFormElement>('form');
  form.addEventListener('change', (event) => {
    const input = event.target as HTMLInputElement;
    if (input.name === 'region') {
      settings.region = input.value as Region;
      updateLengths();
      updateStrip();
    } else {
      settings.length = Number(input.value);
    }
    store.saveSettings(settings);
    updateBest();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    startRound(settings.region, length());
  });

  updateStrip();
  updateLengths();
  updateBest();
}

function startRound(region: Region, length: number) {
  playRound(createRound(region, length), region, length, false);
}

function playRound(questions: Question[], region: Region, length: number, practice: boolean) {
  const outcomes: boolean[] = [];
  let timer: number | undefined;

  function next() {
    clearTimeout(timer);
    if (outcomes.length < questions.length) ask();
    else showResults(questions, outcomes, region, length, practice);
  }

  function ask() {
    const index = outcomes.length;
    const { answer, options } = questions[index]!;
    const following = questions[index + 1];
    if (following) new Image().src = flagUrl(following.answer);

    show('quiz', `
      <header>
        <div class="status">
          <p aria-label="${index + 1}. kérdés, összesen ${questions.length}">${index + 1} / ${questions.length}</p>
          <button class="quiet exit">Kilépés</button>
        </div>
        <div class="progress" aria-hidden="true">
          ${questions.map((_, i) => `<i class="${i < index ? (outcomes[i] ? 'right' : 'wrong') : i === index ? 'current' : ''}"></i>`).join('')}
        </div>
      </header>
      <div class="stage"><img class="flag" src="${flagUrl(answer)}" alt="A kitalálandó zászló"></div>
      <div class="answers">
        <h1 tabindex="-1">Melyik ország zászlaja ez?</h1>
        ${options.map((o) => `<button class="option" data-code="${o.code}">${o.name}</button>`).join('')}
        <div class="after"><p class="feedback" role="status"></p><button class="primary next" hidden>Tovább</button></div>
      </div>
      <dialog aria-labelledby="exit-title">
        <form method="dialog">
          <h2 id="exit-title">Kilépsz a körből?</h2>
          <p>Ha most kilépsz, ennek a körnek az eredménye elvész.</p>
          <button class="primary" value="stay">Folytatom</button>
          <button class="secondary" value="exit">Kilépek</button>
        </form>
      </dialog>`);

    const buttons = [...app.querySelectorAll<HTMLButtonElement>('.option')];
    const nextButton = find<HTMLButtonElement>('.next');
    const dialog = find<HTMLDialogElement>('dialog');
    let advancing = false;

    find('h1').focus({ preventScroll: true });

    for (const button of buttons) {
      button.addEventListener('click', () => {
        const right = button.dataset.code === answer.code;
        outcomes.push(right);
        for (const b of buttons) {
          b.disabled = true;
          if (b.dataset.code === answer.code) b.classList.add('right');
        }
        if (!right) button.classList.add('wrong');
        find('.current').className = right ? 'right' : 'wrong';
        find('.feedback').textContent = right ? 'Helyes!' : `A helyes válasz: ${answer.name}`;
        if (right) {
          advancing = true;
          timer = window.setTimeout(next, NEXT_DELAY);
        } else {
          nextButton.hidden = false;
          nextButton.focus({ preventScroll: true });
        }
      });
    }
    nextButton.addEventListener('click', next);

    find('.exit').addEventListener('click', () => {
      clearTimeout(timer);
      dialog.returnValue = '';
      dialog.showModal();
    });
    dialog.addEventListener('close', () => {
      if (dialog.returnValue === 'exit') showStart();
      else if (advancing) next();
    });
  }

  ask();
}

function showResults(
  questions: Question[], outcomes: boolean[], region: Region, length: number, practice: boolean,
) {
  const correct = outcomes.filter(Boolean).length;
  const score = percent(correct, questions.length);
  const missed = questions.filter((_, i) => !outcomes[i]).map((q) => q.answer);
  const record = !practice && store.recordScore(region, length, score);

  show('results', `
    <header>
      <h1 tabindex="-1">${practice ? 'Gyakorlás' : REGION_NAMES[region]}</h1>
      <p class="score">${score}%</p>
      <p>${questions.length} zászlóból ${correct} helyes${record ? '<strong class="record">Új rekord!</strong>' : ''}</p>
    </header>
    ${missed.length ? `
      <section>
        <h2>Ezeket érdemes átnézni</h2>
        <ul>${missed.map((c) => `<li><img src="${flagUrl(c)}" alt=""><span>${c.name}</span></li>`).join('')}</ul>
      </section>` : '<p class="perfect">Mindet eltaláltad!</p>'}
    <div class="bottom">
      ${missed.length ? '<button class="primary practise">Hibák gyakorlása</button>' : ''}
      <button class="${missed.length ? 'secondary' : 'primary'} again">Új kör</button>
      <button class="quiet change">Beállítások módosítása</button>
    </div>`);

  find('h1').focus({ preventScroll: true });
  app.querySelector('.practise')?.addEventListener('click', () => {
    playRound(buildQuestions(missed), region, length, true);
  });
  find('.again').addEventListener('click', () => startRound(region, length));
  find('.change').addEventListener('click', showStart);
}

showStart();
