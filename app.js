const holidays = [
  {
    id: "confraternizacao",
    date: "2026-01-01",
    name: "Confraternização Universal",
    type: "feriado",
    category: "Civil",
    period: "Dia inteiro",
    reason:
      "Marca o primeiro dia do ano e simboliza paz, renovação e convivência entre povos. No Brasil, é feriado nacional.",
    planning: "Cai em uma quinta-feira, favorecendo descanso prolongado para quem consegue emendar a sexta.",
    tags: ["Ano Novo", "paz", "renovação"],
  },
  {
    id: "carnaval-segunda",
    date: "2026-02-16",
    name: "Carnaval",
    type: "facultativo",
    category: "Cultural",
    period: "Ponto facultativo",
    reason:
      "A festa popular antecede a Quaresma no calendário cristão e ganhou identidade própria no Brasil com blocos, desfiles e ritmos regionais.",
    planning: "Na esfera federal, segunda e terça são ponto facultativo. A regra local pode variar.",
    tags: ["cultura", "festa popular", "Quaresma"],
  },
  {
    id: "carnaval-terca",
    date: "2026-02-17",
    name: "Carnaval",
    type: "facultativo",
    category: "Cultural",
    period: "Ponto facultativo",
    reason:
      "A terça-feira de Carnaval fecha o período mais tradicional da festa, antes do início da Quaresma.",
    planning: "Costuma formar um dos períodos de descanso mais longos do ano para quem segue o calendário federal.",
    tags: ["cultura", "festa popular", "Quaresma"],
  },
  {
    id: "cinzas",
    date: "2026-02-18",
    name: "Quarta-Feira de Cinzas",
    type: "facultativo",
    category: "Religioso",
    period: "Ponto facultativo até as 14h",
    reason:
      "Na tradição cristã, inicia a Quaresma, período de preparação para a Páscoa. No calendário federal, o ponto facultativo vai até as 14h.",
    planning: "A retomada do expediente pode acontecer no período da tarde, conforme a regra de cada órgão ou empresa.",
    tags: ["Quaresma", "Páscoa", "meio período"],
  },
  {
    id: "paixao",
    date: "2026-04-03",
    name: "Paixão de Cristo",
    type: "feriado",
    category: "Religioso",
    period: "Dia inteiro",
    reason:
      "Recorda a crucificação de Jesus Cristo na tradição cristã e integra a Semana Santa, antes do Domingo de Páscoa.",
    planning: "Cai em uma sexta-feira, criando um feriado prolongado nacional.",
    tags: ["Semana Santa", "Páscoa", "sexta-feira"],
  },
  {
    id: "ponte-tiradentes",
    date: "2026-04-20",
    name: "Ponto facultativo",
    type: "facultativo",
    category: "Administrativo",
    period: "Ponto facultativo",
    reason:
      "Data definida administrativamente para organizar o funcionamento dos órgãos federais na véspera do feriado de Tiradentes.",
    planning: "Como 21 de abril cai na terça-feira, a segunda pode virar ponte para quem segue o calendário federal.",
    tags: ["ponte", "administração federal", "Tiradentes"],
  },
  {
    id: "tiradentes",
    date: "2026-04-21",
    name: "Tiradentes",
    type: "feriado",
    category: "Civil",
    period: "Dia inteiro",
    reason:
      "Homenageia Joaquim José da Silva Xavier, o Tiradentes, símbolo da Inconfidência Mineira e da luta por autonomia no período colonial.",
    planning: "Cai em uma terça-feira e pode se conectar ao ponto facultativo de 20 de abril.",
    tags: ["história", "Inconfidência Mineira", "cívico"],
  },
  {
    id: "trabalho",
    date: "2026-05-01",
    name: "Dia Mundial do Trabalho",
    type: "feriado",
    category: "Civil",
    period: "Dia inteiro",
    reason:
      "Celebra as lutas históricas dos trabalhadores por direitos, melhores condições de trabalho e jornada digna.",
    planning: "Em 2026 cai em uma sexta-feira, formando um feriado prolongado nacional.",
    tags: ["trabalho", "direitos", "sexta-feira"],
  },
  {
    id: "corpus-christi",
    date: "2026-06-04",
    name: "Corpus Christi",
    type: "facultativo",
    category: "Religioso",
    period: "Ponto facultativo",
    reason:
      "Celebração católica dedicada à Eucaristia. Em muitas cidades há procissões e tapetes decorativos nas ruas.",
    planning: "Na esfera federal é ponto facultativo; em alguns municípios pode ser feriado local.",
    tags: ["Eucaristia", "católico", "procissões"],
  },
  {
    id: "ponte-corpus",
    date: "2026-06-05",
    name: "Ponto facultativo",
    type: "facultativo",
    category: "Administrativo",
    period: "Ponto facultativo",
    reason:
      "Data administrativa que cria uma ponte depois de Corpus Christi no calendário da administração pública federal.",
    planning: "Pode formar um intervalo de quinta a domingo para quem segue o calendário federal.",
    tags: ["ponte", "Corpus Christi", "administração federal"],
  },
  {
    id: "independencia",
    date: "2026-09-07",
    name: "Independência do Brasil",
    type: "feriado",
    category: "Civil",
    period: "Dia inteiro",
    reason:
      "Lembra a declaração de independência em 1822, marco da separação política entre Brasil e Portugal.",
    planning: "Cai em uma segunda-feira, criando um feriado prolongado nacional.",
    tags: ["história", "1822", "segunda-feira"],
  },
  {
    id: "aparecida",
    date: "2026-10-12",
    name: "Nossa Senhora Aparecida",
    type: "feriado",
    category: "Religioso",
    period: "Dia inteiro",
    reason:
      "Celebra a padroeira do Brasil, ligada à imagem encontrada por pescadores no Rio Paraíba do Sul em 1717.",
    planning: "Também cai em uma segunda-feira, com potencial de fim de semana prolongado.",
    tags: ["padroeira", "católico", "segunda-feira"],
  },
  {
    id: "servidor",
    date: "2026-10-28",
    name: "Dia do Servidor Público federal",
    type: "facultativo",
    category: "Civil",
    period: "Ponto facultativo",
    reason:
      "Reconhece o trabalho dos servidores públicos e sua função na prestação de serviços do Estado.",
    planning: "É ponto facultativo na administração pública federal; não equivale automaticamente a feriado para todos.",
    tags: ["serviço público", "administração federal"],
  },
  {
    id: "finados",
    date: "2026-11-02",
    name: "Finados",
    type: "feriado",
    category: "Religioso",
    period: "Dia inteiro",
    reason:
      "Data dedicada à memória das pessoas falecidas, com visitas a cemitérios, orações e homenagens familiares.",
    planning: "Cai em uma segunda-feira, formando feriado prolongado nacional.",
    tags: ["memória", "homenagem", "segunda-feira"],
  },
  {
    id: "republica",
    date: "2026-11-15",
    name: "Proclamação da República",
    type: "feriado",
    category: "Civil",
    period: "Dia inteiro",
    reason:
      "Recorda o movimento de 1889 que encerrou a monarquia e instaurou o regime republicano no Brasil.",
    planning: "É o único feriado nacional de 2026 que cai no domingo.",
    tags: ["história", "1889", "república"],
  },
  {
    id: "consciencia-negra",
    date: "2026-11-20",
    name: "Dia Nacional de Zumbi e da Consciência Negra",
    type: "feriado",
    category: "Civil",
    period: "Dia inteiro",
    reason:
      "Homenageia Zumbi dos Palmares e promove memória, cultura negra e reflexão sobre igualdade racial no Brasil.",
    planning: "Cai em uma sexta-feira, criando mais um feriado prolongado nacional.",
    tags: ["Zumbi", "Palmares", "igualdade racial"],
  },
  {
    id: "vespera-natal",
    date: "2026-12-24",
    name: "Véspera do Natal",
    type: "facultativo",
    category: "Administrativo",
    period: "Ponto facultativo após as 13h",
    reason:
      "Reduz o expediente federal na preparação para o Natal, uma das celebrações religiosas e familiares mais observadas no país.",
    planning: "O ponto facultativo federal começa após as 13h.",
    tags: ["Natal", "meio período", "fim de ano"],
  },
  {
    id: "natal",
    date: "2026-12-25",
    name: "Natal",
    type: "feriado",
    category: "Religioso",
    period: "Dia inteiro",
    reason:
      "Celebra o nascimento de Jesus Cristo na tradição cristã e também se tornou uma data ampla de encontros familiares.",
    planning: "Cai em uma sexta-feira, formando o último feriado prolongado nacional do ano.",
    tags: ["cristão", "família", "sexta-feira"],
  },
  {
    id: "vespera-ano-novo",
    date: "2026-12-31",
    name: "Véspera do Ano Novo",
    type: "facultativo",
    category: "Administrativo",
    period: "Ponto facultativo após as 13h",
    reason:
      "Organiza o encerramento do expediente federal antes da virada do ano e das celebrações de Ano Novo.",
    planning: "O ponto facultativo federal começa após as 13h.",
    tags: ["Ano Novo", "meio período", "fim de ano"],
  },
];

const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const shortMonths = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});
const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  timeZone: "America/Sao_Paulo",
});

const state = {
  query: "",
  filter: "todos",
  futureOnly: false,
  month: null,
  selectedId: null,
};

const today = startOfDay(new Date());
const holidayDates = holidays.map((holiday) => ({ ...holiday, parsedDate: parseDate(holiday.date) }));
const nextHoliday = holidayDates.find((holiday) => holiday.parsedDate >= today) || holidayDates[holidayDates.length - 1];
state.selectedId = nextHoliday.id;

const elements = {
  metrics: document.querySelector("#metrics"),
  searchInput: document.querySelector("#searchInput"),
  futureOnly: document.querySelector("#futureOnly"),
  filterButtons: document.querySelectorAll("[data-filter]"),
  monthGrid: document.querySelector("#monthGrid"),
  clearMonth: document.querySelector("#clearMonth"),
  holidayList: document.querySelector("#holidayList"),
  holidayDetail: document.querySelector("#holidayDetail"),
  resultCount: document.querySelector("#resultCount"),
  jumpToNext: document.querySelector("#jumpToNext"),
};

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

function startOfDay(value) {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}

function daysBetween(start, end) {
  return Math.round((startOfDay(end) - startOfDay(start)) / 86400000);
}

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function getStatus(holiday) {
  const difference = daysBetween(today, holiday.parsedDate);
  if (difference === 0) return "Hoje";
  if (holiday.id === nextHoliday.id && difference > 0) return "Próximo";
  if (difference < 0) return "Já passou";
  return `Em ${difference} dias`;
}

function getTypeLabel(type) {
  return type === "feriado" ? "Feriado nacional" : "Ponto facultativo";
}

function getFilteredHolidays() {
  const query = normalize(state.query.trim());

  return holidayDates.filter((holiday) => {
    const monthIndex = holiday.parsedDate.getMonth();
    const haystack = normalize(
      [holiday.name, holiday.category, holiday.reason, holiday.planning, holiday.period, monthNames[monthIndex], ...holiday.tags].join(" "),
    );

    if (state.filter !== "todos" && holiday.type !== state.filter) return false;
    if (state.futureOnly && holiday.parsedDate < today) return false;
    if (state.month !== null && monthIndex !== state.month) return false;
    if (query && !haystack.includes(query)) return false;
    return true;
  });
}

function renderMetrics() {
  const holidayCount = holidays.filter((holiday) => holiday.type === "feriado").length;
  const optionalCount = holidays.filter((holiday) => holiday.type === "facultativo").length;
  const weekdayHolidayCount = holidayDates.filter((holiday) => {
    const day = holiday.parsedDate.getDay();
    return holiday.type === "feriado" && day !== 0 && day !== 6;
  }).length;
  const nextLabel =
    nextHoliday.parsedDate >= today
      ? `${nextHoliday.name}, ${nextHoliday.parsedDate.getDate()} de ${monthNames[nextHoliday.parsedDate.getMonth()].toLowerCase()}`
      : "Calendário completo";

  elements.metrics.innerHTML = [
    ["Feriados nacionais", holidayCount],
    ["Pontos facultativos", optionalCount],
    ["Feriados em dia util", weekdayHolidayCount],
    ["Próxima data", nextLabel],
  ]
    .map(
      ([label, value]) => `
        <div class="metric">
          <dt>${label}</dt>
          <dd>${value}</dd>
        </div>
      `,
    )
    .join("");
}

function renderMonths() {
  const counts = monthNames.map((_, index) => holidayDates.filter((holiday) => holiday.parsedDate.getMonth() === index).length);

  elements.monthGrid.innerHTML = monthNames
    .map((name, index) => {
      const count = counts[index];
      const active = state.month === index ? " is-active" : "";
      const empty = count === 0 ? " is-empty" : "";
      return `
        <button class="month-button${active}${empty}" type="button" data-month="${index}" ${count === 0 ? "disabled" : ""}>
          <span class="month-button__abbr">${shortMonths[index]}</span>
          <span class="month-button__name">${name}</span>
          <span class="month-button__count">${count}</span>
        </button>
      `;
    })
    .join("");
}

function renderList() {
  const filtered = getFilteredHolidays();
  elements.resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "data" : "datas"}`;

  if (!filtered.length) {
    elements.holidayList.innerHTML = `
      <div class="empty-state">
        Nenhuma data combina com os filtros atuais.
      </div>
    `;
    renderDetail(null);
    return;
  }

  if (!filtered.some((holiday) => holiday.id === state.selectedId)) {
    state.selectedId = filtered[0].id;
  }

  let currentMonth = null;
  elements.holidayList.innerHTML = filtered
    .map((holiday) => {
      const month = holiday.parsedDate.getMonth();
      const shouldPrintMonth = month !== currentMonth;
      currentMonth = month;

      const status = getStatus(holiday);
      const typeClass = holiday.type === "feriado" ? "badge--holiday" : "badge--optional";
      const selected = holiday.id === state.selectedId ? " is-selected" : "";

      return `
        ${shouldPrintMonth ? `<div class="month-divider">${monthNames[month]}</div>` : ""}
        <button class="holiday-item${selected}" type="button" data-id="${holiday.id}" aria-pressed="${holiday.id === state.selectedId}">
          <span class="holiday-date">
            <strong>${holiday.parsedDate.getDate()}</strong>
            <span>${shortMonths[month]}</span>
          </span>
          <span class="holiday-copy">
            <span class="holiday-title">${holiday.name}</span>
            <span class="holiday-reason">${holiday.reason}</span>
            <span class="holiday-meta">
              <span class="badge ${typeClass}">${getTypeLabel(holiday.type)}</span>
              <span class="badge badge--past">${weekdayFormatter.format(holiday.parsedDate)}</span>
              <span class="badge ${status === "Próximo" || status === "Hoje" ? "badge--next" : "badge--past"}">${status}</span>
            </span>
          </span>
        </button>
      `;
    })
    .join("");

  renderDetail(holidayDates.find((holiday) => holiday.id === state.selectedId));
}

function renderDetail(holiday) {
  if (!holiday) {
    elements.holidayDetail.innerHTML = `
      <div class="empty-state">
        Ajuste os filtros para ver os detalhes.
      </div>
    `;
    return;
  }

  const typeClass = holiday.type === "feriado" ? "badge--holiday" : "badge--optional";
  const month = holiday.parsedDate.getMonth();

  elements.holidayDetail.innerHTML = `
    <div class="detail-hero" data-type="${holiday.type}">
      <div class="detail-date">
        <strong>${holiday.parsedDate.getDate()}</strong>
        <span>${shortMonths[month]}<br>${weekdayFormatter.format(holiday.parsedDate)}</span>
      </div>
      <h3>${holiday.name}</h3>
    </div>
    <div class="detail-body">
      <div class="holiday-meta">
        <span class="badge ${typeClass}">${getTypeLabel(holiday.type)}</span>
        <span class="badge badge--past">${holiday.period}</span>
        <span class="badge badge--past">${holiday.category}</span>
      </div>
      <div class="detail-row">
        <span>Data completa</span>
        <p>${dateFormatter.format(holiday.parsedDate)}</p>
      </div>
      <div class="detail-row">
        <span>Por que existe</span>
        <p>${holiday.reason}</p>
      </div>
      <div class="detail-row">
        <span>Como cai em 2026</span>
        <p>${holiday.planning}</p>
      </div>
      <div class="detail-row">
        <span>Marcadores</span>
        <div class="detail-tags">
          ${holiday.tags.map((tag) => `<span class="badge badge--past">${tag}</span>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function refresh() {
  renderMonths();
  renderList();
}

elements.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  refresh();
});

elements.futureOnly.addEventListener("change", (event) => {
  state.futureOnly = event.target.checked;
  refresh();
});

elements.filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    elements.filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    refresh();
  });
});

elements.monthGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-month]");
  if (!button) return;

  state.month = Number(button.dataset.month);
  refresh();
});

elements.clearMonth.addEventListener("click", () => {
  state.month = null;
  refresh();
});

elements.holidayList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (!button) return;

  state.selectedId = button.dataset.id;
  renderList();
});

elements.jumpToNext.addEventListener("click", () => {
  state.filter = "todos";
  state.futureOnly = false;
  state.month = nextHoliday.parsedDate.getMonth();
  state.selectedId = nextHoliday.id;
  elements.searchInput.value = "";
  state.query = "";
  elements.futureOnly.checked = false;
  elements.filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === "todos");
  });
  refresh();
  document.querySelector("#calendario").scrollIntoView({ behavior: "smooth", block: "start" });
});

renderMetrics();
refresh();
