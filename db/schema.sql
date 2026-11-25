DROP TABLE IF EXISTS renovation, reservation, customer, venue_amenity, amenity, venue, agent, building CASCADE;

CREATE TABLE building (
  building_id    INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  building_name  VARCHAR(100) NOT NULL,
  street_address VARCHAR(200) NOT NULL,
  city           VARCHAR(100) NOT NULL
);

CREATE TABLE agent (
  agent_id         INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  agent_last_name  VARCHAR(50) NOT NULL,
  agent_first_name VARCHAR(50) NOT NULL,
  building_id      INT NOT NULL REFERENCES building (building_id),
  CONSTRAINT agent_unique_name UNIQUE (agent_last_name, agent_first_name)
);

CREATE TABLE venue (
  venue_id   INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  venue_name VARCHAR(100) NOT NULL,
  venue_type VARCHAR(50) NOT NULL,
  floor_no   VARCHAR(4) NOT NULL CHECK (floor_no = 'GF' OR floor_no LIKE '%F'),
  floor_area NUMERIC(8, 2) NOT NULL CHECK (floor_area > 0),
  capacity   INT NOT NULL CHECK (capacity > 0),
  agent_id   INT NOT NULL REFERENCES agent (agent_id)
);

CREATE TABLE amenity (
  amenity_id   INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  amenity_type VARCHAR(50) NOT NULL,
  description  VARCHAR(200) NOT NULL
);

CREATE TABLE venue_amenity (
  venue_id   INT NOT NULL REFERENCES venue (venue_id),
  amenity_id INT NOT NULL REFERENCES amenity (amenity_id),
  quantity   INT NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (venue_id, amenity_id)
);

CREATE TABLE customer (
  customer_id             INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_last_name      VARCHAR(50) NOT NULL,
  customer_first_name     VARCHAR(50) NOT NULL,
  customer_middle_initial VARCHAR(3),
  customer_birthdate      DATE NOT NULL CHECK (customer_birthdate <= CURRENT_DATE),
  customer_location       VARCHAR(100) NOT NULL
);

CREATE TABLE reservation (
  reservation_id         INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id            INT NOT NULL REFERENCES customer (customer_id),
  venue_id               INT NOT NULL REFERENCES venue (venue_id),
  number_of_participants INT NOT NULL CHECK (number_of_participants > 0),
  start_datetime         TIMESTAMP NOT NULL,
  end_datetime           TIMESTAMP NOT NULL,
  CONSTRAINT reservation_valid_period CHECK (end_datetime > start_datetime)
);

CREATE TABLE renovation (
  renovation_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  venue_id      INT NOT NULL REFERENCES venue (venue_id),
  start_date    DATE NOT NULL,
  end_date      DATE CHECK (end_date >= start_date),
  description   VARCHAR(300) NOT NULL
);
