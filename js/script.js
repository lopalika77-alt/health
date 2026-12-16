function splitKineticTitle() {
  const title = document.querySelector("[data-split-text]");
  if (!title || title.dataset.splitDone) return;
  title.dataset.splitDone = "true";

  function splitNode(node) {
    if (node.nodeType !== Node.TEXT_NODE) {
      [...node.childNodes].forEach(splitNode);
      return;
    }
    const originalText = node.textContent;
    const words = originalText.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    const fragment = document.createDocumentFragment();
    if (/^\s/.test(originalText)) fragment.appendChild(document.createTextNode(" "));
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "text-word";
      span.style.setProperty("--word-index", String(index));
      span.textContent = word;
      fragment.appendChild(span);
      if (index < words.length - 1) fragment.appendChild(document.createTextNode(" "));
    });
    if (/\s$/.test(originalText)) fragment.appendChild(document.createTextNode(" "));
    node.replaceWith(fragment);
  }

  [...title.childNodes].forEach(splitNode);
}

splitKineticTitle();

function initPhotoParallax() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".doctor-card__photo, .article-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      const image = card.querySelector("img");
      if (image) {
        image.style.transform = `scale(1.06) translate(${x * 7}px, ${y * 7}px)`;
      }
    });
    card.addEventListener("pointerleave", () => {
      const image = card.querySelector("img");
      if (image) image.style.transform = "";
    });
  });
}

const doctors = [
  {
    id:"anna-smirnova",
    name:"Анна Смирнова",
    specialty:"Терапевт",
    experience:"12 лет опыта",
    rating:"5.0",
    reviews:"186 отзывов",
    education:"МГМСУ им. Евдокимова",
    languages:"Русский · Английский",
    photo:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    weekdays:[1,2,3,4,5],
    slots:["09:00","09:30","10:30","12:00","14:30","16:00","17:30"]
  },
  {
    id:"mikhail-ivanov",
    name:"Михаил Иванов",
    specialty:"Кардиолог",
    experience:"15 лет опыта",
    rating:"4.9",
    reviews:"214 отзывов",
    education:"Первый МГМУ им. Сеченова",
    languages:"Русский",
    photo:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    weekdays:[1,2,4,5,6],
    slots:["08:30","10:00","11:30","13:00","15:30","17:00"]
  },
  {
    id:"elena-kuznetsova",
    name:"Елена Кузнецова",
    specialty:"Педиатр",
    experience:"10 лет опыта",
    rating:"5.0",
    reviews:"163 отзыва",
    education:"РНИМУ им. Пирогова",
    languages:"Русский · Английский",
    photo:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
    weekdays:[1,3,4,5,6],
    slots:["09:00","10:30","12:30","14:00","16:30","18:00"]
  },
  {
    id:"aleksey-morozov",
    name:"Алексей Морозов",
    specialty:"Невролог",
    experience:"14 лет опыта",
    rating:"4.8",
    reviews:"129 отзывов",
    education:"СПбГУП им. Павлова",
    languages:"Русский",
    photo:"https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=85",
    weekdays:[2,3,4,5],
    slots:["09:30","11:00","13:30","15:00","17:30"]
  },
  {
    id:"daria-belova",
    name:"Дарья Белова",
    specialty:"Дерматолог",
    experience:"9 лет опыта",
    rating:"4.9",
    reviews:"98 отзывов",
    education:"Казанский ГМУ",
    languages:"Русский · Татарский",
    photo:"https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&q=85",
    weekdays:[1,2,3,5,6],
    slots:["09:00","10:00","12:00","13:30","15:30","17:00"]
  },
  {
    id:"igor-volkov",
    name:"Игорь Волков",
    specialty:"Эндокринолог",
    experience:"16 лет опыта",
    rating:"4.9",
    reviews:"177 отзывов",
    education:"РНИМУ им. Пирогова",
    languages:"Русский · Английский",
    photo:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85",
    weekdays:[1,2,4,5,6],
    slots:["08:30","10:30","12:30","14:30","16:30","18:00"]
  }
];

const specialties = [
  {id:"therapy",name:"Терапевт",icon:"＋",description:"Общий осмотр и направление"},
  {id:"cardiology",name:"Кардиолог",icon:"♥",description:"Сердце и сосуды"},
  {id:"pediatrics",name:"Педиатр",icon:"☀",description:"Для детей от 0 до 18"},
  {id:"neurology",name:"Невролог",icon:"◎",description:"Нервная система"},
  {id:"dermatology",name:"Дерматолог",icon:"◌",description:"Кожа, волосы и ногти"},
  {id:"endocrinology",name:"Эндокринолог",icon:"△",description:"Гормоны и обмен"},
  {id:"unknown",name:"Пока не знаю",icon:"?",description:"Поможем определить профиль"}
];

const specialtyNames = Object.fromEntries(specialties.map((item)=>[item.name,item.id]));

const doctorsGrid = document.querySelector("#doctors-grid");

function renderDoctors(items = doctors) {
  doctorsGrid.innerHTML = items.map((doctor) => `
    <article class="doctor-card reveal">
      <div class="doctor-card__photo">
        <img src="${doctor.photo}" alt="${doctor.name}, ${doctor.specialty}" loading="lazy">
        <span class="doctor-card__status">Принимает</span>
      </div>
      <div class="doctor-card__body">
        <div class="doctor-card__title">
          <div><h3>${doctor.name}</h3><p>${doctor.specialty}</p></div>
          <span class="doctor-card__rating">★ ${doctor.rating}</span>
        </div>
        <p class="doctor-card__experience">${doctor.experience} · ${doctor.languages}</p>
        <p class="doctor-card__education">${doctor.education}</p>
        <div class="doctor-card__footer">
          <span>${doctor.reviews}</span>
          <button type="button" data-book-doctor="${doctor.id}">Записаться <span>→</span></button>
        </div>
      </div>
    </article>
  `).join("");
}

renderDoctors();
initPhotoParallax();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

function setNavOpen(isOpen) {
  nav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
}

menuToggle.addEventListener("click", () => {
  setNavOpen(!nav.classList.contains("open"));
});

document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    setNavOpen(false);
  });
});

document.addEventListener("click", (event) => {
  if (nav.classList.contains("open") && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
    setNavOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setNavOpen(false);
    menuToggle.focus();
  }
});

const sections = [...document.querySelectorAll("main section[id], header[id]")];
const navLinks = [...document.querySelectorAll(".nav__link")];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link)=>link.classList.toggle("active",link.getAttribute("href")===`#${visible.target.id}`));
  }, {rootMargin:"-20% 0px -65%",threshold:[0,.25,.5]});
  sections.forEach((section)=>sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries,observer)=>{
    entries.forEach((entry)=>{
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, {rootMargin:"0px 0px -8% 0px",threshold:.08});
  document.querySelectorAll(".reveal").forEach((element,index)=>{
    element.style.setProperty("--reveal-delay",`${(index%4)*70}ms`);
    revealObserver.observe(element);
  });
} else {
  document.querySelectorAll(".reveal").forEach((element)=>element.classList.add("visible"));
}

const modal = document.querySelector("#appointment-modal");
const form = document.querySelector("#appointment-form");
const toast = document.querySelector("#toast");
const bookingState = {
  step:1,
  specialty:"",
  doctorId:"",
  date:"",
  slot:"",
  calendarMonth:new Date()
};

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth()+1).padStart(2,"0");
  const d = String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}

function dateFromKey(key) {
  const [y,m,d] = key.split("-").map(Number);
  return new Date(y,m-1,d);
}

function saveDraft() {
  try {
    localStorage.setItem("healthcare.bookingDraft.v1",JSON.stringify({
      step:bookingState.step,
      specialty:bookingState.specialty,
      doctorId:bookingState.doctorId,
      date:bookingState.date,
      slot:bookingState.slot,
      savedAt:Date.now()
    }));
  } catch (_) {}
}

function restoreDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem("healthcare.bookingDraft.v1"));
    if (!draft || Date.now()-draft.savedAt > 48*60*60*1000) return;
    if (draft.specialty) bookingState.specialty=draft.specialty;
    if (draft.doctorId && doctors.some((item)=>item.id===draft.doctorId)) bookingState.doctorId=draft.doctorId;
    if (draft.date) bookingState.date=draft.date;
    if (draft.slot) bookingState.slot=draft.slot;
  } catch (_) {}
}

function clearDraft() {
  try { localStorage.removeItem("healthcare.bookingDraft.v1"); } catch (_) {}
}

restoreDraft();

function renderSpecialties() {
  document.querySelector("#specialty-grid").innerHTML = specialties.map((item)=>`
    <button type="button" class="specialty-option ${bookingState.specialty===item.name?"selected":""}" data-specialty="${item.name}">
      <span>${item.icon}</span>
      <strong>${item.name}</strong>
      <small>${item.description}</small>
    </button>
  `).join("");
}

function renderDoctorPicker() {
  let items = doctors;
  if (bookingState.specialty && bookingState.specialty !== "Пока не знаю") {
    items = doctors.filter((doctor)=>doctor.specialty===bookingState.specialty);
  }
  document.querySelector("#doctor-picker").innerHTML = items.map((doctor)=>`
    <button type="button" class="doctor-option ${bookingState.doctorId===doctor.id?"selected":""}" data-doctor="${doctor.id}">
      <img src="${doctor.photo}" alt="" loading="lazy">
      <span class="doctor-option__info">
        <strong>${doctor.name}</strong>
        <small>${doctor.specialty} · ${doctor.experience}</small>
        <em>Ближайшее время на этой неделе</em>
      </span>
      <span class="doctor-option__rating">★ ${doctor.rating}</span>
    </button>
  `).join("");
  if (!items.length) document.querySelector("#doctor-picker").innerHTML="<p class=\"empty-state\">Для выбранного направления пока нет доступных врачей.</p>";
}

function getBookingWindow() {
  const now = new Date();
  const today = new Date(now.getFullYear(),now.getMonth(),now.getDate());
  return Array.from({length:30},(_,index)=>{
    const date = new Date(today);
    date.setDate(today.getDate()+index);
    return date;
  });
}

function getAvailableSlots(doctorId,dateKey) {
  const doctor = doctors.find((item)=>item.id===doctorId);
  if (!doctor || !dateKey) return [];
  const date = dateFromKey(dateKey);
  if (!doctor.weekdays.includes(date.getDay())) return [];
  if (dateKey < toDateKey(new Date())) return [];

  const now = new Date();
  const isToday = dateKey === toDateKey(now);
  return doctor.slots.filter((slot)=>{
    if (!isToday) return true;
    const [hour,minute] = slot.split(":").map(Number);
    const slotTime = new Date(now.getFullYear(),now.getMonth(),now.getDate(),hour,minute);
    return slotTime > new Date(now.getTime()+60*60*1000);
  });
}

function renderCalendar() {
  const month = bookingState.calendarMonth;
  const monthStart = new Date(month.getFullYear(),month.getMonth(),1);
  const monthEnd = new Date(month.getFullYear(),month.getMonth()+1,0);
  document.querySelector("#calendar-month").textContent = month.toLocaleDateString("ru-RU",{month:"long",year:"numeric"});

  const mondayOffset = (monthStart.getDay()+6)%7;
  const windowKeys = new Set(getBookingWindow().map(toDateKey));
  let html="";
  for (let i=0;i<mondayOffset;i++) html+="<span class=\"calendar-day empty\"></span>";
  for (let day=1;day<=monthEnd.getDate();day++) {
    const date = new Date(month.getFullYear(),month.getMonth(),day);
    const key = toDateKey(date);
    const slots = getAvailableSlots(bookingState.doctorId,key);
    const disabled = !windowKeys.has(key)||slots.length===0;
    html+=`<button type="button" class="calendar-day ${bookingState.date===key?"selected":""}" data-date="${key}" ${disabled?"disabled":""} aria-label="${date.toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}">${day}${slots.length?`<i></i>`:""}</button>`;
  }
  document.querySelector("#calendar-grid").innerHTML=html;
  renderSlots();
}

function renderSlots() {
  const container=document.querySelector("#slot-grid");
  if (!bookingState.date) {
    container.innerHTML="<p>Выберите доступную дату</p>";
    return;
  }
  const slots=getAvailableSlots(bookingState.doctorId,bookingState.date);
  if (!slots.length) {
    container.innerHTML="<p>На эту дату свободных времен нет</p>";
    return;
  }
  container.innerHTML=slots.map((slot)=>`<button type="button" class="${bookingState.slot===slot?"selected":""}" data-slot="${slot}">${slot}</button>`).join("");
}

function updateSummary() {
  const doctor=doctors.find((item)=>item.id===bookingState.doctorId);
  document.querySelector("#summary-specialty").textContent=bookingState.specialty||"Не выбран";
  document.querySelector("#summary-doctor").textContent=doctor?.name||"Любой доступный";
  document.querySelector("#summary-time").textContent=bookingState.date&&bookingState.slot
    ?`${dateFromKey(bookingState.date).toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}, ${bookingState.slot}`
    :"Не выбраны";
}

const titles=["К какому специалисту обратиться?","Выберите своего врача","Удобная дата и время","Расскажите о себе","Проверьте данные"];

function setStep(step) {
  bookingState.step=step;
  document.querySelectorAll(".booking-step").forEach((element)=>element.classList.toggle("active",Number(element.dataset.step)===step));
  document.querySelector("#booking-progress").textContent=`Шаг ${step} из 5`;
  document.querySelector("#booking-title").textContent=titles[step-1];
  document.querySelector("#booking-progressbar").style.width=`${step*20}%`;
  document.querySelector("#booking-back").hidden=step===1;
  document.querySelector("#booking-next").innerHTML=step===5?"Подтвердить запись <span>→</span>":"Продолжить <span>→</span>";
  updateSummary();
  saveDraft();
}

function openAppointment(options={}) {
  if (options.specialty) {
    bookingState.specialty=options.specialty;
    const doctor=doctors.find((item)=>item.id===bookingState.doctorId);
    if (!doctor||doctor.specialty!==options.specialty) {
      bookingState.doctorId="";
      bookingState.date="";
      bookingState.slot="";
    }
  }
  if (options.doctorId) {
    const doctor=doctors.find((item)=>item.id===options.doctorId);
    if (doctor) {
      bookingState.doctorId=doctor.id;
      bookingState.specialty=doctor.specialty;
    }
  }
  renderSpecialties();
  renderDoctorPicker();
  renderCalendar();
  setStep(1);
  if (!modal.open) modal.showModal();
}

document.querySelectorAll("[data-open-appointment]").forEach((button)=>button.addEventListener("click",()=>openAppointment()));

document.querySelectorAll("[data-close-appointment]").forEach((button)=>button.addEventListener("click",()=>modal.close()));

modal.addEventListener("click",(event)=>{if(event.target===modal) modal.close();});

document.querySelector("#specialty-grid").addEventListener("click",(event)=>{
  const button=event.target.closest("[data-specialty]");
  if (!button) return;
  const specialty=button.dataset.specialty;
  if (bookingState.specialty!==specialty) {
    bookingState.specialty=specialty;
    bookingState.doctorId="";
    bookingState.date="";
    bookingState.slot="";
  }
  renderSpecialties();
  renderDoctorPicker();
  updateSummary();
  document.querySelector("#specialty-error").textContent="";
  saveDraft();
});

document.querySelector("#doctor-picker").addEventListener("click",(event)=>{
  const button=event.target.closest("[data-doctor]");
  if (!button) return;
  if (bookingState.doctorId!==button.dataset.doctor) {
    bookingState.doctorId=button.dataset.doctor;
    const selectedDoctor=doctors.find((item)=>item.id===button.dataset.doctor);
    if (selectedDoctor) bookingState.specialty=selectedDoctor.specialty;
    bookingState.date="";
    bookingState.slot="";
  }
  renderDoctorPicker();
  renderCalendar();
  updateSummary();
  document.querySelector("#doctor-error").textContent="";
  saveDraft();
});

doctorsGrid.addEventListener("click",(event)=>{
  const button=event.target.closest("[data-book-doctor]");
  if (!button) return;
  openAppointment({doctorId:button.dataset.bookDoctor});
});

document.querySelector("#calendar-grid").addEventListener("click",(event)=>{
  const button=event.target.closest("[data-date]");
  if (!button||button.disabled) return;
  if (bookingState.date!==button.dataset.date) bookingState.slot="";
  bookingState.date=button.dataset.date;
  renderCalendar();
  updateSummary();
  document.querySelector("#datetime-error").textContent="";
  saveDraft();
});

document.querySelector("#slot-grid").addEventListener("click",(event)=>{
  const button=event.target.closest("[data-slot]");
  if (!button) return;
  bookingState.slot=button.dataset.slot;
  renderSlots();
  updateSummary();
  document.querySelector("#datetime-error").textContent="";
  saveDraft();
});

document.querySelector("#calendar-prev").addEventListener("click",()=>{
  const next=new Date(bookingState.calendarMonth.getFullYear(),bookingState.calendarMonth.getMonth(),1);
  next.setMonth(next.getMonth()-1);
  const first=new Date(new Date().getFullYear(),new Date().getMonth(),1);
  if (next>=first) {bookingState.calendarMonth=new Date(next.getFullYear(),next.getMonth(),1);renderCalendar();}
});

document.querySelector("#calendar-next").addEventListener("click",()=>{
  const next=new Date(bookingState.calendarMonth.getFullYear(),bookingState.calendarMonth.getMonth(),1);
  next.setMonth(next.getMonth()+1);
  const max=new Date(getBookingWindow().at(-1).getFullYear(),getBookingWindow().at(-1).getMonth(),1);
  if (next<=max) {bookingState.calendarMonth=new Date(next.getFullYear(),next.getMonth(),1);renderCalendar();}
});

function validatePhone(phone) {
  return phone.replace(/\D/g,"").length>=10;
}

function validateStep(step) {
  if (step===1&&!bookingState.specialty) {
    document.querySelector("#specialty-error").textContent="Выберите направление или вариант «Пока не знаю».";
    return false;
  }
  if (step===2&&!bookingState.doctorId) {
    document.querySelector("#doctor-error").textContent="Выберите врача для продолжения.";
    return false;
  }
  if (step===3&&(!bookingState.date||!bookingState.slot)) {
    document.querySelector("#datetime-error").textContent="Выберите доступную дату и время.";
    return false;
  }
  if (step===4) {
    const name=form.elements.name.value.trim();
    const phone=form.elements.phone.value.trim();
    const email=form.elements.email.value.trim();
    const age=form.elements.age.value;
    const reason=form.elements.reason.value.trim();
    const consent=form.elements.consent.checked;
    if (!name||name.length<2) {document.querySelector("#patient-error").textContent="Укажите имя и фамилию.";form.elements.name.focus();return false;}
    if (!validatePhone(phone)) {document.querySelector("#patient-error").textContent="Введите корректный номер телефона.";form.elements.phone.focus();return false;}
    if (!email.includes("@")||email.length<5) {document.querySelector("#patient-error").textContent="Введите корректный email.";form.elements.email.focus();return false;}
    if (!age||Number(age)<1||Number(age)>120) {document.querySelector("#patient-error").textContent="Укажите корректный возраст пациента.";form.elements.age.focus();return false;}
    if (reason.length<10) {document.querySelector("#patient-error").textContent="Опишите повод обращения хотя бы одним предложением.";form.elements.reason.focus();return false;}
    if (!consent) {document.querySelector("#patient-error").textContent="Подтвердите согласие на обработку данных.";form.elements.consent.focus();return false;}
    document.querySelector("#confirm-specialty").textContent=bookingState.specialty;
    document.querySelector("#confirm-doctor").textContent=doctors.find((item)=>item.id===bookingState.doctorId)?.name||"—";
    document.querySelector("#confirm-time").textContent=`${dateFromKey(bookingState.date).toLocaleDateString("ru-RU",{day:"numeric",month:"long",year:"numeric"})}, ${bookingState.slot}`;
    document.querySelector("#confirm-contact").textContent=`${name} · ${phone}`;
  }
  return true;
}

document.querySelector("#booking-back").addEventListener("click",()=>{
  if (bookingState.step>1) setStep(bookingState.step-1);
});

document.querySelector("#booking-next").addEventListener("click",()=>{
  if (!validateStep(bookingState.step)) return;
  if (bookingState.step<5) {setStep(bookingState.step+1);return;}

  const currentSlots=getAvailableSlots(bookingState.doctorId,bookingState.date);
  if (!currentSlots.includes(bookingState.slot)) {
    bookingState.slot="";
    setStep(3);
    document.querySelector("#datetime-error").textContent="Это время больше недоступно. Выберите другой слот.";
    return;
  }

  const doctor=doctors.find((item)=>item.id===bookingState.doctorId);
  const code=`HC-${String(Date.now()).slice(-6)}`;
  const successText=document.querySelector("#success-text");
  successText.textContent=`${doctor.name}, ${dateFromKey(bookingState.date).toLocaleDateString("ru-RU",{day:"numeric",month:"long"})} в ${bookingState.slot}. Это демонстрационная заявка на прием в браузере.`;
  document.querySelector("#success-code").textContent=code;
  document.querySelectorAll(".booking-step").forEach((element)=>element.classList.remove("active"));
  document.querySelector(".booking-success").classList.add("active");
  document.querySelector(".booking-actions").hidden=true;
  document.querySelector("#booking-progress").textContent="Готово";
  document.querySelector("#booking-title").textContent="Запись оформлена";
  document.querySelector("#booking-progressbar").style.width="100%";

  const dateHistory=toDateKey(new Date());
  try {
    const history=JSON.parse(localStorage.getItem("healthcare.bookingHistory.v1")||"[]");
    history.unshift({code,specialty:bookingState.specialty,doctor:doctor.name,date:bookingState.date,slot:bookingState.slot,createdAt:dateHistory,status:"Ожидает подтверждения"});
    localStorage.setItem("healthcare.bookingHistory.v1",JSON.stringify(history.slice(0,10)));
  } catch (_) {}
  clearDraft();
  toast.querySelector("p").innerHTML=`<strong>Заявка принята</strong><br>Номер: ${code}`;
  toast.classList.add("visible");
  window.setTimeout(()=>toast.classList.remove("visible"),5000);
});

modal.addEventListener("close",()=>{
  if (!document.querySelector(".booking-success").classList.contains("active")) saveDraft();
  document.querySelector(".booking-actions").hidden=false;
  document.querySelector(".booking-success").classList.remove("active");
});

const storyModal = document.querySelector("#story-modal");
const storyButton = document.querySelector("#story-button");
const storyCloseButton = document.querySelector(".story-modal__close");
let storyTrigger = null;

function openStoryModal() {
  if (!storyModal) return;
  storyTrigger = document.activeElement;
  storyModal.classList.add("open");
  storyModal.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
  window.setTimeout(() => storyCloseButton?.focus(), 50);
}

function closeStoryModal({ restoreFocus = true } = {}) {
  if (!storyModal) return;
  storyModal.classList.remove("open");
  storyModal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
  if (restoreFocus && storyTrigger instanceof HTMLElement) storyTrigger.focus();
}

storyButton?.addEventListener("click", openStoryModal);
storyCloseButton?.addEventListener("click", () => closeStoryModal());

storyModal?.addEventListener("click",(event)=>{
  if (event.target === storyModal) closeStoryModal();
});

document.addEventListener("keydown",(event)=>{
  if (event.key==="Escape" && storyModal?.classList.contains("open")) closeStoryModal();
});

storyModal?.querySelector("[data-open-appointment]")?.addEventListener("click",()=>{
  closeStoryModal({restoreFocus:false});
  openAppointment();
});

document.querySelectorAll('a[href="#top"], [data-scroll-top]').forEach((link)=>{
  link.addEventListener("click",(event)=>{
    event.preventDefault();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top:0,
      left:0,
      behavior:reducedMotion ? "auto" : "smooth"
    });
  });
});
