export function statystykiDzialow(results, zadania) {
  const zadaniaPoId = new Map(zadania.map((z) => [z.id, z]));
  const statystyki = {};

  for (const res of results) {
    const bledne = new Set(res.bledne);

    for (const id of res.zadania ?? []) {
      const zadanie = zadaniaPoId.get(id);
      if (!zadanie) continue;

      for (const dzial of zadanie.dzialy) {
        statystyki[dzial] ??= { poprawne: 0, wszystkie: 0 };
        statystyki[dzial].wszystkie += 1;
        if (!bledne.has(id)) statystyki[dzial].poprawne += 1;
      }
    }
  }

  return Object.entries(statystyki)
    .map(([dzial, s]) => ({
      dzial,
      ...s,
      procent: Math.round((s.poprawne / s.wszystkie) * 100),
    }))
    .sort((a, b) => a.procent - b.procent); // najsłabsze na górze
}
