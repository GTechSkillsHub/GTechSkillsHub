-- Tables behind the public forms: apply, contact, newsletter and donation pledges.
-- Visitors may INSERT only. Nobody can read submissions with the public key;
-- staff read them in the Supabase dashboard.

create table public.applications (
	id uuid primary key default gen_random_uuid(),
	name text not null check (char_length(name) between 1 and 120),
	age smallint not null check (age between 16 and 100),
	phone text not null check (char_length(phone) between 5 and 40),
	location text not null check (char_length(location) between 1 and 120),
	program text not null check (char_length(program) between 1 and 160),
	motivation text not null check (char_length(motivation) between 1 and 5000),
	created_at timestamptz not null default now()
);

create table public.contact_messages (
	id uuid primary key default gen_random_uuid(),
	first_name text not null check (char_length(first_name) between 1 and 80),
	last_name text not null check (char_length(last_name) between 1 and 80),
	email text not null check (char_length(email) between 3 and 254),
	phone text check (char_length(phone) <= 40),
	message text not null check (char_length(message) between 1 and 5000),
	created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
	id uuid primary key default gen_random_uuid(),
	email text not null unique check (char_length(email) between 3 and 254 and email = lower(email)),
	created_at timestamptz not null default now()
);

create table public.donation_pledges (
	id uuid primary key default gen_random_uuid(),
	name text not null check (char_length(name) between 1 and 120),
	email text not null check (char_length(email) between 3 and 254),
	phone text check (char_length(phone) <= 40),
	amount_usd numeric(10, 2) not null check (amount_usd > 0 and amount_usd <= 1000000),
	cause text not null check (char_length(cause) between 1 and 120),
	message text check (char_length(message) <= 5000),
	created_at timestamptz not null default now()
);

alter table public.applications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.donation_pledges enable row level security;

revoke all on public.applications, public.contact_messages,
	public.newsletter_subscribers, public.donation_pledges from anon, authenticated;

-- Column-level grants, so clients cannot set id or created_at.
grant insert (name, age, phone, location, program, motivation)
	on public.applications to anon, authenticated;
grant insert (first_name, last_name, email, phone, message)
	on public.contact_messages to anon, authenticated;
grant insert (email)
	on public.newsletter_subscribers to anon, authenticated;
grant insert (name, email, phone, amount_usd, cause, message)
	on public.donation_pledges to anon, authenticated;

create policy "Anyone can apply" on public.applications
	for insert to anon, authenticated with check (true);
create policy "Anyone can send a message" on public.contact_messages
	for insert to anon, authenticated with check (true);
create policy "Anyone can subscribe" on public.newsletter_subscribers
	for insert to anon, authenticated with check (true);
create policy "Anyone can pledge" on public.donation_pledges
	for insert to anon, authenticated with check (true);
