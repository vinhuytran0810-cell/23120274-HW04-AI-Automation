const { test, expect, productFields, sorted, attachFeedback, recordProductState } = require('../../fixtures/fr15.fixture');
const data = require('../../test-data/fr15-products.json');

test.use({ baseURL: data.setup.adminBaseURL, trace: 'off' });

test.describe('FR-15 – CRUD and valid boundaries', () => {
  for (const scenario of data.cases.filter((c) => c.group === 'crud')) {
    test(`${scenario.id} – ${scenario.title}`, async ({ productStore: store, adminProducts: ui }, testInfo) => {
      testInfo.annotations.push({ type: 'SRS', description: `${data.source}; lines ${scenario.ruleLines}` });
      const seeded = ['read', 'edit', 'delete', 'isolation'].includes(scenario.action);
      const target = seeded ? await store.create() : null;
      const observer = ['delete', 'isolation'].includes(scenario.action)
        ? await store.create(data.setup.observer) : null;
      await ui.open(store.categories.length);

      if (scenario.action === 'read') {
        await ui.expectRow(target, scenario.expected.rowCount);
        await ui.edit(target);
        await ui.expectValues(target);
        await ui.form.getByRole('button', { name: 'Hủy sửa', exact: true }).click();
        await ui.open(store.categories.length);
        await ui.expectRow(target, scenario.expected.rowCount);
        expect((await store.list()).find((p) => p.id === target.id)).toEqual(target);
        return;
      }

      if (scenario.action === 'delete') {
        const otherBefore = await store.others(target.id);
        const feedback = await ui.remove(target);
        await attachFeedback(testInfo, feedback);
        expect(feedback.updates.some((r) => r.status >= 200 && r.status < 300), 'UI deletion must complete').toBe(scenario.expected.accepted);
        await expect.poll(async () => (await store.list()).filter((p) => p.id === target.id)).toEqual([]);
        await ui.expectRow(target, scenario.expected.rowCount);
        expect(await store.others(target.id)).toEqual(otherBefore);
        await ui.open(store.categories.length);
        await ui.expectRow(target, scenario.expected.rowCount);
        await ui.expectRow(observer);
        return;
      }

      if (scenario.action === 'category-options') {
        expect(sorted(await ui.categoryOptions())).toEqual(sorted(store.categories.map((c) => ({ id: c.id, name: c.name }))));
        const selected = await ui.category.inputValue();
        expect(store.categories.some((c) => String(c.id) === selected)).toBe(scenario.expected.selectedCategoryExists);
        // No empty or invented option, DOM injection or fabricated category is used.
        expect((await ui.categoryOptions()).every((c) => Number.isInteger(c.id))).toBe(true);
      }

      const candidate = store.materialize({ ...(target ? productFields(target) : {}), ...scenario.input });
      const otherBefore = target ? await store.others(target.id) : null;
      if (target) await ui.edit(target);
      await ui.fill(candidate);
      if (target) await recordProductState(testInfo, 'before-submit', store, ui, { candidate, target, observer });
      if (scenario.expected.nameLength) await expect(ui.name).toHaveValue(scenario.input.name);
      const feedback = await ui.submit(target?.id);
      await attachFeedback(testInfo, feedback);
      expect(feedback.updates.some((r) => r.status >= 200 && r.status < 300), 'A successful UI write is a prerequisite for persistence/invariants').toBe(scenario.expected.accepted);

      let saved;
      await expect.poll(async () => {
        const all = await store.discover();
        const matches = target ? all.filter((p) => p.id === target.id)
          : all.filter((p) => p.description === candidate.description);
        saved = matches.length === 1 ? matches[0] : null;
        return matches.map(productFields);
      }, { message: `${scenario.id}: exact product saved by the UI` }).toEqual([productFields(candidate)]);
      // Persistence is already proven. Keep recording B/reload even if A's immediate UI is stale.
      await ui.expectRow(saved, scenario.expected.rowCount, { soft: true });

      if (scenario.expected.othersUnchanged) {
        // First prove the target save; only then inspect non-target invariants.
        expect(await store.others(target.id), 'All non-target saved products must remain unchanged').toEqual(otherBefore);
        await expect.soft(ui.row(observer).getByRole('cell', { name: observer.name, exact: true }),
          'Observer B must retain its name in the immediate UI, before reload').toBeVisible();
        await expect.soft(ui.row(observer).getByRole('cell', { name: `${observer.price} ₫`, exact: true }),
          'Observer B must retain its price in the immediate UI, before reload').toBeVisible();
      }

      if (target) await recordProductState(testInfo, 'before-reload', store, ui, { candidate, target, observer, saved });
      await ui.open(store.categories.length);
      await ui.expectRow(saved, scenario.expected.rowCount);
      if (target) await recordProductState(testInfo, 'after-reload', store, ui, { candidate, target, observer, saved });
      await ui.edit(saved);
      await ui.expectValues(saved);
      if (scenario.expected.othersUnchanged) {
        await ui.expectRow(observer);
        expect(await store.others(target.id)).toEqual(otherBefore);
      }
    });
  }
});
