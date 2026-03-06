const salida = document.querySelector("#salida");
const statusEl = document.querySelector("#status");

function setStatus(msg) {
  statusEl.textContent = `Estado: ${msg}`;
}

function setSalida(text) {
  salida.textContent = text;
}

function limpiarSalida() {
  setSalida("Salida limpia ✅");
}


class GhibliAPI {
  constructor(baseUrl = "https://ghibliapi.vercel.app/films") { 
    this.baseUrl = baseUrl;
    this.cache = null;
}

  async getFilms() {
    if (this.cache) {
      console.log("📦 getFilms(): usando cache local (sin fetch)");
      return this.cache;
    }

    console.log("🌐 getFilms(): haciendo fetch a", this.baseUrl);

    const res = await fetch(this.baseUrl);

    // Si falla (por ejemplo, endpoint caído), lanzamos error
    if (!res.ok) throw new Error(`Error al obtener films (HTTP ${res.status})`);

    const data = await res.json();
    this.cache = data;
    console.log("✅ getFilms(): data recibida y guardada en cache. Cantidad:", data.length);
    return data;
  }


  async listarTitulosYDirectores() {
    const films = await this.getFilms();
    const tabla = films.map(f => ({
      title: f.title,
      director: f.director
    }));

    console.table(tabla); 
    return tabla;        
  }

  async listarTitulosYAnio() {
    const films = await this.getFilms();
    const tabla = films.map(f => ({
      title: f.title,
      release_date: f.release_date
    }));

    console.table(tabla);
    return tabla;
  }


  async filtrarPorAnioPrompt() {
    const anio = parseInt(prompt("Ingrese un año (YYYY):"), 10);

    if (Number.isNaN(anio)) {
      console.warn("Año inválido");
      return { anio: null, peliculas: [], error: "Año inválido" };
    }

    const films = await this.getFilms();
    const peliculas = films.filter(f => parseInt(f.release_date, 10) === anio);


    console.table(peliculas.map(p => ({
      title: p.title,
      release_date: p.release_date,
      director: p.director
    })));

    return { anio, peliculas };
  }

  
  async listarTitulosYDescripcion() {
    const films = await this.getFilms();
    const lista = films.map(f => ({
      title: f.title,
      description: f.description
    }));

    console.table(lista.map(x => ({ title: x.title, descriptionPreview: x.description.slice(0, 60) + "..." })));
    return lista;
  }

 
  async listarIds() {
    const films = await this.getFilms();
    const ids = films.map(f => f.id);
    console.log("IDs:", ids);
    return ids;
  }
}

let api = new GhibliAPI("https://ghibliapi.vercel.app/films");


async function conFallback(asyncFn) {
  try {
    return await asyncFn();
  } catch (e) {
    console.warn("⚠️ Falló el endpoint principal. Intentando fallback Vercel…", e.message);

    api = new GhibliAPI("https://ghibliapi.vercel.app/films");
    setStatus("endpoint alternativo (vercel) por fallo del principal");
    return await asyncFn();
  }
}



function renderTablaSimple(rows, columns) {
 
  const lines = rows.map(r => columns.map(c => `${c}: ${r[c]}`).join(" | "));
  return lines.join("\n");
}

function renderListaSimple(items, label = "item") {
  return items.map((x, i) => `${i + 1}. ${label}: ${x}`).join("\n");
}


document.querySelector("#btnTitulosDirectores").addEventListener("click", async () => {
  setStatus("cargando títulos y directores…");
  setSalida("Cargando… mira la consola para console.table()");

  try {
    const tabla = await conFallback(() => api.listarTitulosYDirectores());
    setSalida(renderTablaSimple(tabla, ["title", "director"]));
    setStatus("ok ✅ (títulos y directores)");
  } catch (e) {
    setSalida(`❌ Error: ${e.message}`);
    setStatus("error ❌");
  }
});

document.querySelector("#btnTitulosAnio").addEventListener("click", async () => {
  setStatus("cargando títulos y año…");
  setSalida("Cargando…");

  try {
    const tabla = await conFallback(() => api.listarTitulosYAnio());
    setSalida(renderTablaSimple(tabla, ["title", "release_date"]));
    setStatus("ok ✅ (títulos y año)");
  } catch (e) {
    setSalida(`❌ Error: ${e.message}`);
    setStatus("error ❌");
  }
});

document.querySelector("#btnFiltrarAnio").addEventListener("click", async () => {
  setStatus("filtrando por año…");
  setSalida("Abriendo prompt…");

  try {
    const result = await conFallback(() => api.filtrarPorAnioPrompt());

    if (result.error) {
      setSalida(`⚠️ ${result.error}`);
      setStatus("año inválido ⚠️");
      return;
    }

    if (result.peliculas.length === 0) {
      setSalida(`No se encontraron películas del año ${result.anio}.`);
      setStatus("ok ✅ (sin resultados)");
      return;
    }

    const salidaTxt = result.peliculas
      .map(p => `- ${p.title} (${p.release_date}) | Director: ${p.director}`)
      .join("\n");

    setSalida(`Películas del año ${result.anio}:\n${salidaTxt}`);
    setStatus("ok ✅ (filtrado por año)");
  } catch (e) {
    setSalida(`❌ Error: ${e.message}`);
    setStatus("error ❌");
  }
});

document.querySelector("#btnTitulosDescripcion").addEventListener("click", async () => {
  setStatus("cargando títulos y descripción…");
  setSalida("Cargando…");

  try {
    const lista = await conFallback(() => api.listarTitulosYDescripcion());

    const salidaTxt = lista
      .map(x => `• ${x.title}\n  ${x.description}\n`)
      .join("\n");

    setSalida(salidaTxt);
    setStatus("ok ✅ (títulos y descripción)");
  } catch (e) {
    setSalida(`❌ Error: ${e.message}`);
    setStatus("error ❌");
  }
});

document.querySelector("#btnListarIds").addEventListener("click", async () => {
  setStatus("listando IDs…");
  setSalida("Cargando…");

  try {
    const ids = await conFallback(() => api.listarIds());
    setSalida(renderListaSimple(ids, "id"));
    setStatus("ok ✅ (IDs)");
  } catch (e) {
    setSalida(`❌ Error: ${e.message}`);
    setStatus("error ❌");
  }
});

document.querySelector("#btnLimpiar").addEventListener("click", () => {
  limpiarSalida();
  setStatus("limpio ✅");
});