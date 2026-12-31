-- Un curso, un nivel (31-12-2026). Las lecciones B1 y B2 de ciberseguridad y las B1 de
-- fuerzas de seguridad tienen ahora su propio curso. Aquí se mueve lo que los alumnos ya
-- habían hecho. Se puede repetir sin problema. activity_log no se toca: es el registro
-- de lo que pasó, con el nombre que tenía entonces.
begin;

create temp table moved (old_slug text, new_slug text, lesson text) on commit drop;
insert into moved
select 'ingles-para-ciberseguridad', 'ingles-para-ciberseguridad-b1', unnest(array[
  'explicar-una-alerta','investigar-un-phishing','relevo-de-turno','vulnerabilidades-y-parches',
  'pedir-y-negar-accesos','formar-a-los-empleados','escribir-el-informe','entrevista-de-analista'])
union all
select 'ingles-para-ciberseguridad', 'ingles-para-ciberseguridad-b2', unnest(array[
  'primera-hora-de-un-ransomware','informar-a-direccion','brecha-de-datos','presentar-un-pentest',
  'evaluar-a-un-proveedor','responder-a-una-auditoria','defender-el-presupuesto','lecciones-aprendidas'])
union all
select 'ingles-para-fuerzas-seguridad', 'ingles-para-fuerzas-seguridad-b1', unnest(array[
  'control-de-trafico','recoger-una-denuncia-por-robo','descripcion-de-un-testigo','calmar-una-discusion',
  'accidente-de-trafico-leve','primer-contacto-con-una-victima','derechos-de-una-persona-detenida','patrulla-conjunta']);

-- Quien estaba inscrito en el curso con todos los niveles lo sigue estando en cada uno.
insert into public.enrollments (user_id, course_slug, enrollment_type, enrolled_at, expires_at, active)
select e.user_id, m.new_slug, e.enrollment_type, e.enrolled_at, e.expires_at, e.active
from public.enrollments e
join (select distinct old_slug, new_slug from moved) m on m.old_slug = e.course_slug
on conflict (user_id, course_slug) do nothing;

update public.lesson_progress p set course_slug = m.new_slug
from moved m
where p.course_slug = m.old_slug and p.lesson_slug = m.lesson
  and not exists (
    select 1 from public.lesson_progress q
    where q.user_id = p.user_id and q.course_slug = m.new_slug and q.lesson_slug = p.lesson_slug);

update public.practice_sessions s set course_slug = m.new_slug
from moved m
where s.course_slug = m.old_slug and s.lesson_slug = m.lesson;

commit;
