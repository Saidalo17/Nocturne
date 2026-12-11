import type { ReactNode } from "react";
import { ActionForm } from "@/components/admin/ActionForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EventFields } from "@/components/admin/EventFields";
import { Field, TextArea } from "@/components/admin/Field";
import { MenuItemFields } from "@/components/admin/MenuItemFields";
import { menuSections, type MenuSectionId } from "@/data/demo";
import { requireAdmin } from "@/lib/auth";
import { getContacts, getFaq, getTexts } from "@/lib/content";
import { getDb } from "@/lib/db";
import { formatEventDate, formatSum } from "@/lib/format";
import {
  deleteEvent,
  deleteMenuItem,
  saveContacts,
  saveEvent,
  saveFaq,
  saveMenuItem,
  saveTexts,
} from "../../content-actions";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-12">
      <h2 className="mb-5 text-3xl">{title}</h2>
      {children}
    </div>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="border-b border-brass/30">
      <summary className="cursor-pointer py-3">{title}</summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

export default async function ContentPage() {
  await requireAdmin();
  const db = getDb();
  if (!db) return null;

  const [menu, events, contacts, faq, texts] = await Promise.all([
    db.menuItem.findMany({ orderBy: { position: "asc" } }),
    db.event.findMany({ orderBy: { startsAt: "asc" } }),
    getContacts(),
    getFaq(),
    getTexts(),
  ]);

  return (
    <>
      <h1 className="text-4xl">Контент сайта</h1>

      <Block title="Тексты">
        <ActionForm action={saveTexts} submitLabel="Сохранить тексты">
          <TextArea
            label="Текст на первом экране"
            name="hero"
            defaultValue={texts.hero}
          />
          <TextArea
            label="Текст «О нас»"
            name="about"
            rows={5}
            defaultValue={texts.about}
          />
        </ActionForm>
      </Block>

      <Block title="Контакты">
        <ActionForm action={saveContacts} submitLabel="Сохранить контакты">
          <Field label="Адрес" name="address" defaultValue={contacts.address} />
          <Field label="Телефон" name="phone" defaultValue={contacts.phone} />
          <Field
            label="Часы работы"
            name="hours"
            defaultValue={contacts.hours}
          />
          <label className="flex items-center gap-2">
            <input type="checkbox" name="demo" defaultChecked={contacts.demo} />
            Данные демонстрационные (снимите, когда впишете настоящие)
          </label>
        </ActionForm>
      </Block>

      <Block title="Меню">
        <Row title="＋ Добавить позицию">
          <ActionForm
            action={saveMenuItem.bind(null, null)}
            submitLabel="Добавить"
            resetOnSuccess
          >
            <MenuItemFields />
          </ActionForm>
        </Row>
        {menuSections.map((section) => (
          <div key={section.id} className="mt-6">
            <h3 className="text-xl">{section.title}</h3>
            {menu
              .filter((item) => item.section === section.id)
              .map((item) => (
                <Row
                  key={item.id}
                  title={`${item.name} · ${formatSum(item.priceSum)}${item.isVisible ? "" : " · скрыто"}`}
                >
                  <ActionForm
                    action={saveMenuItem.bind(null, item.id)}
                    submitLabel="Сохранить"
                  >
                    <MenuItemFields
                      item={{
                        ...item,
                        section: item.section as MenuSectionId,
                      }}
                    />
                  </ActionForm>
                  <DeleteButton
                    action={deleteMenuItem.bind(null, item.id)}
                    what={item.name}
                  />
                </Row>
              ))}
          </div>
        ))}
      </Block>

      <Block title="Афиша">
        <Row title="＋ Добавить концерт">
          <ActionForm
            action={saveEvent.bind(null, null)}
            submitLabel="Добавить"
            resetOnSuccess
          >
            <EventFields />
          </ActionForm>
        </Row>
        {events.map((event) => (
          <Row
            key={event.id}
            title={`${event.title} · ${formatEventDate(event.startsAt.toISOString()).date}`}
          >
            <ActionForm
              action={saveEvent.bind(null, event.id)}
              submitLabel="Сохранить"
            >
              <EventFields event={event} />
            </ActionForm>
            <DeleteButton
              action={deleteEvent.bind(null, event.id)}
              what={event.title}
            />
          </Row>
        ))}
      </Block>

      <Block title="Частые вопросы на сайте">
        <p className="mb-4 text-haze">
          Чтобы удалить вопрос, очистите оба его поля.
        </p>
        <ActionForm action={saveFaq} submitLabel="Сохранить вопросы">
          {[...faq, { question: "", answer: "" }].map((item, index) => (
            <fieldset
              key={`${index}-${item.question}`}
              className="space-y-2 border-b border-brass/30 pb-4"
            >
              <Field
                label={item.question ? `Вопрос ${index + 1}` : "Новый вопрос"}
                name="question"
                defaultValue={item.question}
              />
              <TextArea
                label="Ответ"
                name="answer"
                defaultValue={item.answer}
              />
            </fieldset>
          ))}
        </ActionForm>
      </Block>
    </>
  );
}
