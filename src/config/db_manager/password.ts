export const insertPasswordQuery = `
INSERT INTO Passwords (userId, description, username, password, isActive)
VALUES (@userId, @description, @username, @password, @isActive)
`;

export const getPasswordsByUserQuery = `
SELECT id, description as site, username as name, password
FROM Passwords
WHERE userId = @userId
ORDER BY id DESC
`;

export const updatePasswordQuery = `
UPDATE Passwords
SET description = COALESCE(@description, description),
    username = COALESCE(@username, username),
    password = COALESCE(@password, password)
WHERE id = @id AND userId = @userId
`;

export const deletePasswordQuery = `
DELETE FROM Passwords
WHERE id = @id AND userId = @userId
`;
