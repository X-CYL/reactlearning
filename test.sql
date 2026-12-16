-- Active: 1797257592215@@127.0.0.1@3306@users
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
show tables;
use users;
show tables;
select * from user;
select * from articles;
insert into articles (id,title,alt,content,picture,user_id)
VALUES (1,"la ville", "une ville en hiver","une ville en hivers apres la tombee de la neige","../../media/athens.jpeg",2),
        (2,"la campagne","la campagen en ete","une ferme a la campagne et ete et a l ombre d'un arbre","../../media/chapiteau.jpeg",2);
describe user;
describe articles;

select id, pseudo from user;

alter table user
modify email VARCHAR(100) NOT NULL;

SELECT email, COUNT(*)
FROM user
GROUP BY email
HAVING COUNT(*) > 1;

select id, pseudo, email from user;

delete from user;

DELETE FROM user
WHERE id IN (2, 3, 4, 5, 6);

ALTER TABLE articles
DROP column user_id;

alter table articles
DROP FOREIGN KEY fk_articles_users;

INSERT INTO user (pseudo,email,pass)
 VALUES("ludovic","castellastro@gmail.com","wdfwdvvwsdvkn77");