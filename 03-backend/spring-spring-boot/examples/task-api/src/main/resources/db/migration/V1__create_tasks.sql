create table tasks (
    id uuid primary key,
    title varchar(200) not null,
    description varchar(2000),
    status varchar(20) not null,
    created_at timestamp with time zone not null,
    completed_at timestamp with time zone,
    version bigint not null default 0,
    constraint ck_tasks_status check (status in ('OPEN', 'COMPLETED')),
    constraint ck_tasks_completion check (
        (status = 'OPEN' and completed_at is null)
        or (status = 'COMPLETED' and completed_at is not null)
    )
);

create index idx_tasks_status_created_at on tasks (status, created_at desc);
create index idx_tasks_created_at_id on tasks (created_at desc, id desc);

