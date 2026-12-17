import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { profile, navigation } from "../lib/config.ts";
import { projects, projectCategories } from "../lib/projects.ts";

test("Услуги ведут к контактам без обработчика заявок", () => {
  assert.ok(navigation.some(([id]) => id === "contacts"));
  assert.match(profile.contacts.email, /^[^@\s]+@[^@\s]+$/);
  assert.ok(profile.contacts.telegram && profile.contacts.phone);
  assert.equal(existsSync(new URL("../app/api/leads/route.ts", import.meta.url)), false);
});

test("У каждого проекта есть внешняя ссылка и обе обложки", () => {
  for (const project of projects) {
    assert.equal(new URL(project.url).protocol, "https:");
    assert.ok(projectCategories.includes(project.category));
    for (const suffix of ["", "-mobile"]) {
      const file = (project.image ?? project.slug) + suffix + ".webp";
      assert.ok(existsSync(new URL("../public/images/" + file, import.meta.url)), file);
    }
  }
});
