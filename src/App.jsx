import React, { useState } from 'react';
import {
  Button, Input, Form, Pagination, Modal, Map,
  Router, Route, Link, createStore,
} from './ui-kit';

// ── Стор ──────────────────────────────────────────────────────────────
const counter = createStore({ count: 0 });

function Counter() {
  const count = counter.useStore((s) => s.count);
  return (
    <div className="demo-row">
      <Button variant="secondary" onClick={() => counter.setState((s) => ({ count: s.count - 1 }))}>−</Button>
      <strong style={{ minWidth: 40, textAlign: 'center' }}>{count}</strong>
      <Button onClick={() => counter.setState((s) => ({ count: s.count + 1 }))}>+</Button>
    </div>
  );
}

// ── Демо-страницы ─────────────────────────────────────────────────────
function HomePage() {
  const [page, setPage] = useState(3);
  const [modalOpen, setModalOpen] = useState(false);
  const [saved, setSaved] = useState('');

  return (
    <section>
      <h2>Компоненты</h2>

      <h3>Стор</h3>
      <Counter />

      <h3>Форма (Input + Button)</h3>
      <Form
        initialValues={{ email: '', name: '' }}
        onSubmit={(values) => {
          const errors = {};
          if (!values.email.includes('@')) errors.email = 'Введите корректный e-mail';
          if (!values.name.trim()) errors.name = 'Укажите имя';
          if (Object.keys(errors).length) return errors;
          setSaved(`${values.name} <${values.email}>`);
        }}
      >
        {({ submitting }) => (
          <>
            <Input name="name" label="Имя" placeholder="Иван" />
            <Input name="email" label="E-mail" type="email" placeholder="ivan@mail.ru" />
            <Button type="submit" loading={submitting}>Отправить</Button>
            {saved && <p className="uk-ok">Сохранено: {saved}</p>}
          </>
        )}
      </Form>

      <h3>Пагинация</h3>
      <Pagination page={page} totalPages={12} onChange={setPage} />
      <p>Текущая страница: {page}</p>

      <h3>Модальное окно</h3>
      <Button variant="ghost" onClick={() => setModalOpen(true)}>Открыть модалку</Button>
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Пример модалки"
        footer={<Button onClick={() => setModalOpen(false)}>Понятно</Button>}
      >
        <p>Это модальное окно из ui-kit. Закрывается по крестику, Esc или клику мимо.</p>
      </Modal>

      <h3>Карта</h3>
      <Map
        markers={[
          { id: 1, x: 30, y: 25, label: 'Офис', description: 'ул. Ленина, 1' },
          { id: 2, x: 65, y: 40, label: 'Склад', description: 'зона B' },
          { id: 3, x: 50, y: 15, label: 'Точка C' },
        ]}
      />
    </section>
  );
}

function ListPage() {
  const [page, setPage] = useState(1);
  const rows = Array.from({ length: 5 }, (_, i) => `Запись ${(page - 1) * 5 + i + 1}`);
  return (
    <section>
      <h2>Список</h2>
      <ul>{rows.map((r) => <li key={r}>{r}</li>)}</ul>
      <Pagination page={page} totalPages={7} onChange={setPage} />
    </section>
  );
}

function ProfilePage({ params }) {
  return (
    <section>
      <h2>Профиль</h2>
      <p>
        Параметр из маршрута <code>:id</code> = <strong>{params.id}</strong>
      </p>
    </section>
  );
}

// ── Приложение с роутингом ───────────────────────────────────────────
export default function App() {
  return (
    <Router>
      <nav className="demo-nav">
        <Link to="/">Демо</Link>
        <Link to="/list">Список</Link>
        <Link to="/profile/42">Профиль</Link>
      </nav>
      <main className="demo-main">
        <Route path="/"><HomePage /></Route>
        <Route path="/list"><ListPage /></Route>
        <Route path="/profile/:id"><ProfilePage /></Route>
      </main>
    </Router>
  );
}
