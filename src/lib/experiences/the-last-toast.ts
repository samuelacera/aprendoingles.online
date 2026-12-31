import type { Experience } from "./types";

/**
 * «The Last Toast»: what is public. ⚠️ This repo is public too: who did it,
 * what each suspect hides and the clues are NOT here, they come from the
 * `experiences` table (docs/experiencias.md). Nothing here may give them away.
 */
const at = (file: string) => `/experiencias/the-last-toast/${file}`;

export const THE_LAST_TOAST: Experience = {
  slug: "the-last-toast",
  title: "The Last Toast",
  level: "B1",
  minutes: 25,
  tagline: "Nochevieja, un hotel aislado por la nieve y un muerto en la biblioteca. Interroga a cuatro sospechosos y acusa a uno.",
  image: at("escena.webp"),
  imageAlt: "La biblioteca de Blackwood House de noche: chimenea encendida, nieve en la ventana, un reloj que marca las doce menos veinte y una copa volcada en la mesa.",
  cover: at("portada.jpg"),
  seo: {
    title: "The Last Toast: juego de misterio en inglés (B1)",
    description:
      "Resuelve un crimen hablando inglés. Interroga por voz a cuatro sospechosos, reúne pistas y acusa al culpable. Nivel B1, unos 25 minutos y la primera partida, gratis.",
  },
  practise: [
    { icon: "question", title: "Preguntar en pasado", text: "«Where were you?», «What did you do?», «Did you see anybody?». La gramática que más se atasca, usada de verdad." },
    { icon: "headphones", title: "Entender cuatro acentos", text: "Una inglesa, un irlandés, una doctora india y un americano. Hablan claro, pero cada uno a su manera." },
    { icon: "chat", title: "Insistir con educación", text: "«Are you sure?», «Tom told me something different». Repreguntar sin quedarte en blanco." },
  ],
  intro: {
    audio: at("intro.mp3"),
    text: "New Year's Eve. Blackwood House, a small hotel in the north of England. Heavy snow has closed the only road. Five people are having dinner. At midnight, they are going to open a special bottle... for the last toast of the year.\n\nBut Victor Hale, the owner of the hotel, never hears the clock strike twelve. At twenty to twelve, they find him in the library. He is dead. And there is poison in his glass.\n\nNobody can enter the house. Nobody can leave it. So the killer... is still inside.\n\nYou are the detective. You have four suspects, and only one conversation with each of them. Listen carefully. Everybody here has a secret. But only one of them is a murderer.",
  },
  facts: [
    { icon: "alert", en: "Victor Hale, 62, is dead. He was the owner of the hotel.", es: "Victor Hale, 62 años, el dueño del hotel, ha muerto." },
    { icon: "target", en: "There was heart medicine in his glass. The bottle was clean.", es: "Había medicina para el corazón en su copa. La botella estaba limpia." },
    { icon: "lock", en: "Snow closed the road. Only four other people were in the house.", es: "La nieve cortó la carretera. En la casa solo había otras cuatro personas." },
  ],
  timeline: [
    { time: "9:00", en: "The five have dinner together.", es: "Cenan los cinco juntos." },
    { time: "10:45", en: "Dinner ends.", es: "Termina la cena." },
    { time: "11:00", en: "Tom takes champagne and Victor's own glass to the library.", es: "Tom lleva a la biblioteca el champán y la copa de Victor." },
    { time: "11:10", en: "The phone rings. Victor leaves his full glass on the table and goes to answer.", es: "Suena el teléfono. Victor deja la copa llena en la mesa y va a contestar.", key: true },
    { time: "11:20", en: "Victor comes back and drinks.", es: "Victor vuelve y bebe.", key: true },
    { time: "11:40", en: "Tom finds him dead.", es: "Tom le encuentra muerto." },
  ],
  suspects: [
    {
      id: "eleanor",
      name: "Eleanor Hale",
      role: "The wife",
      age: 55,
      photo: at("eleanor.webp"),
      bio: "Married to Victor for twenty-six years. Elegant, proud and a little cold.",
      bioEs: "Casada con Victor desde hace veintiséis años. Elegante, orgullosa y un poco fría.",
      ask: ["Dónde estaba entre las 11:10 y las 11:20", "Cómo iba su matrimonio", "Si vio u oyó algo raro", "Qué le contó Victor ese día"],
      questions: [
        { en: "Where were you at ten past eleven?", es: "¿Dónde estaba a las once y diez?" },
        { en: "What were you doing in your room?", es: "¿Qué hacía en su habitación?" },
        { en: "Were you happy with Victor?", es: "¿Era feliz con Victor?" },
        { en: "Did you see or hear anything strange?", es: "¿Vio u oyó algo raro?" },
        { en: "Did Victor tell you anything important?", es: "¿Le contó Victor algo importante?" },
      ],
    },
    {
      id: "tom",
      name: "Tom Brennan",
      role: "The chef",
      age: 34,
      photo: at("tom.webp"),
      bio: "He carried the glass, and he found the body. He is very nervous.",
      bioEs: "Llevó la copa y encontró el cuerpo. Está muy nervioso.",
      ask: ["Dónde estaba entre las 11:10 y las 11:20", "Cómo se llevaba con su jefe", "A quién vio después de la cena", "Cómo va el hotel de dinero"],
      questions: [
        { en: "Where were you when the phone rang?", es: "¿Dónde estaba cuando sonó el teléfono?" },
        { en: "What were you doing there?", es: "¿Qué hacía allí?" },
        { en: "Did you have any problems with Victor?", es: "¿Tenía algún problema con Victor?" },
        { en: "Who did you see after dinner?", es: "¿A quién vio después de la cena?" },
        { en: "Does the hotel have money problems?", es: "¿Tiene el hotel problemas de dinero?" },
      ],
    },
    {
      id: "priya",
      name: "Dr Priya Nair",
      role: "The doctor",
      age: 47,
      photo: at("priya.webp"),
      bio: "Victor's doctor for ten years. Calm and exact. She knows a lot about medicine.",
      bioEs: "La médica de Victor desde hace diez años. Tranquila y precisa. Sabe mucho de medicinas.",
      ask: ["Dónde estaba entre las 11:10 y las 11:20", "De dónde salió la medicina", "Quién se acercó a su maletín", "Qué relación tenía con Victor"],
      questions: [
        { en: "Where were you after dinner?", es: "¿Dónde estaba después de la cena?" },
        { en: "Is there anything missing from your medical bag?", es: "¿Falta algo en su maletín?" },
        { en: "Who was near your bag?", es: "¿Quién estuvo cerca de su maletín?" },
        { en: "Did Victor know a secret about you?", es: "¿Sabía Victor algún secreto suyo?" },
        { en: "Did you see anybody from the lounge?", es: "¿Vio a alguien desde el salón?" },
      ],
    },
    {
      id: "jack",
      name: "Jack Whitmore",
      role: "The business partner",
      age: 50,
      photo: at("jack.webp"),
      bio: "Victor's American partner for eight years. Friendly, charming and very helpful.",
      bioEs: "El socio americano de Victor desde hace ocho años. Simpático, encantador y muy servicial.",
      ask: ["Dónde estaba entre las 11:10 y las 11:20", "Cómo va el negocio", "Qué sabe de los demás", "Qué hizo durante la cena"],
      questions: [
        { en: "What did you do after dinner?", es: "¿Qué hizo después de la cena?" },
        { en: "Can anybody confirm that?", es: "¿Puede confirmarlo alguien?" },
        { en: "How is the business going?", es: "¿Cómo va el negocio?" },
        { en: "Did anybody have a problem with Victor?", es: "¿Tenía alguien un problema con Victor?" },
        { en: "Are you sure? Somebody told me something different.", es: "¿Seguro? Me han contado otra cosa." },
      ],
    },
  ],
};
