CREATE TABLE IF NOT EXISTS session_details (
  session_id INT NOT NULL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  platform VARCHAR(150) NOT NULL,
  agenda TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_session_details_session
    FOREIGN KEY (session_id) REFERENCES sessions(id)
);
