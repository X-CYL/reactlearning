-- Active: 1796907389468@@127.0.0.1@3306@users
show databases;
show tables;
select * from personnes;
insert into personnes (nom, prenom,email,pass)
values ("schiaratura","sabine","ss@aol.com","qsdqsdvqsdvç!"'(&u")');
alter table personnes
drop column nom;

alter table personnes
RENAME column prenom to pseudo;

rename table personnes to user;

create table articles(
    id int not null AUTO_INCREMENT primary key,
    title varchar(40) not null,
    alt varchar(40) not null,
    content TEXT not null,
    picture varchar (200)
);

alter table articles add column user_id int not null;
alter table articles
ADD CONSTRAINT fk_articles_users
FOREIGN KEY (user_id)
REFERENCES user(id);

describe articles;
