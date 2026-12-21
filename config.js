/* =========================================================
   CONFIGURACIÓN DEL SITIO
   Este es el ÚNICO archivo que necesitas editar.
   Si dejas un valor vacío (''), esa función simplemente no aparece.
   ========================================================= */
window.CV_CONFIG = {

  // Dirección pública de la web (con la barra final).
  siteUrl: 'https://rodrigoalvza.github.io/generador-cv/',

  /* ---------- Analítica (Umami Cloud, sin cookies) ----------
     1. Crea una cuenta gratis en https://cloud.umami.is
     2. Add website → Domain: rodrigoalvza.github.io
     3. Copia el "Website ID" (algo como 1a2b3c4d-....) y pégalo aquí. */
  umamiWebsiteId: '5fa53164-425b-455b-974b-e7814428faad',
  // Solo se cuentan visitas desde este dominio (así no cuentas tus pruebas en local).
  umamiDomains: 'rodrigoalvza.github.io',

  /* ---------- Donaciones ----------
     Tu página de Ko-fi o Buy Me a Coffee, p. ej. 'https://ko-fi.com/tunombre' */
  donationUrl: 'https://ko-fi.com/rodrigoalvarezzache',
  donationLabel: 'Invítame a un café',

  /* ---------- Datos del titular (obligatorios por la LSSI si obtienes ingresos) ----------
     Aparecen en el Aviso legal y en la Política de privacidad. */
  titular: {
    nombre: 'Rodrigo Alvarez Zache',      // Nombre y apellidos
    nif: '49331700N',                     // NIF/DNI (obligatorio si hay actividad económica)
    domicilio: 'Carballo',                // Ciudad o dirección de contacto
    email: 'rodrizache@gmail.com'         // Email de contacto
  },

  /* ---------- Recursos recomendados (enlaces de afiliado) ----------
     Aparecen en la página "Recursos". Añade tantos como quieras.
     Usa tus enlaces con código de afiliado en "url".
     Ejemplo:
     {
       titulo: 'Curso de inglés para entrevistas de trabajo',
       descripcion: 'Practica las preguntas más habituales en inglés.',
       categoria: 'Formación',
       url: 'https://…tu-enlace-de-afiliado…',
       afiliado: true
     },
  */
  recursos: []
};
