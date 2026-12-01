-- Problem statements are announced later, so registration no longer collects one.
alter table public.registrations alter column problem_statement drop not null;
