export default function NotFound() {
  return (
    <section className="page-card page-card--not-found">
      <span className="page-badge page-badge--warn">Помилка 404</span>
      <h2>Ресурс не знайдено</h2>
      <p className="page-lead">Перевірте правильність адреси або скористайтеся навігацією вище.</p>
    </section>
  );
}