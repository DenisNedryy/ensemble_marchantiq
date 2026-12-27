CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    name VARCHAR(250) NOT NULL,
    email VARCHAR(250) UNIQUE,
    password VARCHAR(255) NOT NULL,
    isAdmin BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB;


CREATE TABLE news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    titre VARCHAR(255) NOT NULL,
    img_url VARCHAR(500),
    category ENUM(
        'mobilier', 'bibelot', 'militaria', 'livre', 'numismatique',
        'tableau', 'carte-postale', 'divers'
    ),
    description TEXT
) ENGINE=InnoDB;


CREATE TABLE threads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    news_uuid VARCHAR(36) NOT NULL,
    sous_titre VARCHAR(250) NOT NULL,
    description TEXT,
    FOREIGN KEY (news_uuid) REFERENCES news(uuid) ON DELETE CASCADE
) ENGINE=InnoDB;


CREATE TABLE threads_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    thread_uuid VARCHAR(36) NOT NULL,
    img_url VARCHAR(500) NOT NULL,
    position INT DEFAULT 0,
    commentaire VARCHAR(500),
    FOREIGN KEY (thread_uuid) REFERENCES threads(uuid) ON DELETE CASCADE
) ENGINE=InnoDB;


CREATE TABLE items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    user_id INT NOT NULL,
    name VARCHAR(250) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    artist VARCHAR(250),
    state VARCHAR(250),
    matiere VARCHAR(250),
    longeur VARCHAR(250),
    largeur VARCHAR(250),
    hauteur VARCHAR(250),
    diam VARCHAR(250),
    profondeur VARCHAR(250),
    style VARCHAR(250),
    epoque VARCHAR(250),
    year VARCHAR(250),
    category ENUM(
        'mobilier', 'bibelot', 'militaria', 'livre', 'numismatique',
        'tableau', 'carte-postale', 'divers'
    ),
    description TEXT,
    isNew BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;


CREATE TABLE items_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    item_id INT NOT NULL,
    img_url VARCHAR(500) NOT NULL,
    alt_text VARCHAR(255),
    position INT DEFAULT 0,
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
) ENGINE=InnoDB;
