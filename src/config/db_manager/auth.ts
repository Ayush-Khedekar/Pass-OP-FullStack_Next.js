export const getUserByUsernameQuery = `
  SELECT * FROM Users WHERE username = @username
`;

export const checkUserByContactEmailQuery = `
  SELECT * FROM Users WHERE contact = @contact OR email = @email
`;

export const createUserQuery = `
  INSERT INTO Users (fullName, email, contact, username, password, createdAt)
  VALUES (@fullName, @email, @contact, @username, @password, @createdAt)
`;

export const getUserByIdQuery = `
SELECT id, fullName, email, contact, username
FROM Users
WHERE id = @id
`;