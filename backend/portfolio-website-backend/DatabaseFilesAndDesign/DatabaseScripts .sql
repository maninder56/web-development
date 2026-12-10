SHOW DATABASES;

USE portfolio_db;

SHOW TABLES;


-- Table column Info

SHOW COLUMNS
FROM messages;


--  Table data

SELECT * FROM messages;




-- SELECT
--     U.Email,
--     RT.TokenHash,
--     Rt.ExpiresAt
-- FROM users U
-- LEFT JOIN refreshtokens RT
--     ON U.UserId = RT.UserId;
