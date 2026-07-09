-- Sample seed data for the Cyberwing Banking
-- All seeded users share the password: password123
-- (hashed below with bcrypt, 10 salt rounds)

INSERT INTO users (name, email, password, balance) VALUES
('Ali Raza', 'ali@example.com', '$2a$10$XeERdP1ggAvGpz61cbq5GudTxRUhvKtvWEY0KoP1mFy1RyiASgaP2', 5000.00),
('Sara Khan', 'sara@example.com', '$2a$10$XeERdP1ggAvGpz61cbq5GudTxRUhvKtvWEY0KoP1mFy1RyiASgaP2', 3000.00),
('Bilal Ahmed', 'bilal@example.com', '$2a$10$XeERdP1ggAvGpz61cbq5GudTxRUhvKtvWEY0KoP1mFy1RyiASgaP2', 1500.00);

-- Sample transactions between seeded users
INSERT INTO transactions (sender_id, receiver_id, amount, transaction_date) VALUES
(1, 2, 500.00, NOW() - INTERVAL '3 days'),
(2, 3, 250.00, NOW() - INTERVAL '2 days'),
(3, 1, 100.00, NOW() - INTERVAL '1 day');
