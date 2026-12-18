import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const script = readFileSync("site/script.js", "utf8");
const start = script.indexOf("const translations =");
const dictionaries = script.slice(start, script.indexOf("\n};", start) + 3);
const startFn = script.indexOf("function applyKeyedTranslations(language) {");
const fn = script.slice(startFn, script.indexOf("\nfunction applyLanguage(", startFn));
const files = ["site/index.html", "site/cases/index.html", "site/cases/ciop-terminal.html", "site/cases/ciop-monitoramento.html"];
for (const file of files) assert.match(readFileSync(file, "utf8"), /script\.js\?v=20261218-ciop-monitoramento/);
const keys = [...new Set(files.flatMap(file => [...readFileSync(file,"utf8").matchAll(/data-i18n="((?:terminal|monitor)\.[^"]+)"/g)].map(m=>m[1])))];
for (const language of ["pt-BR", "en-US"]) {
 const elements = keys.map(key => ({dataset:{i18n:key}, textContent:"texto original"}));
 elements.push({dataset:{i18n:"terminal.missing"}, textContent:"texto original"});
 const document = {querySelectorAll(selector) { return selector === "[data-i18n]" ? elements : []; }};
 runInNewContext(dictionaries + "\nconst ptToEn = {}; const enToPt = {};\n" + fn + "\napplyKeyedTranslations(" + JSON.stringify(language) + ");", {document});
 for (const el of elements.slice(0,-1)) {
  assert.notEqual(el.textContent, el.dataset.i18n, language + ": " + el.dataset.i18n);
  assert.notEqual(el.textContent, "texto original", language + ": " + el.dataset.i18n);
 }
 assert.equal(elements.at(-1).textContent, "texto original");
}
console.log("CIOP Terminal and monitoring translations rendered in PT/EN; fallback preserved.");
