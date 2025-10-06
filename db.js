const knex = require("knex")({
    client: "sqlite3",
    connection: {
        filename: "./creature_database.db"
    },
    useNullAsDefault: true
});

// Test database connection
knex.raw("SELECT 1").then(() => {
    console.log("SQLite connected successfully");
}).catch(err => {
    console.error("SQLite connection error:", err);
});

// Create table if it doesn't exist
knex.schema.hasTable("Creature").then(exists => {
    if (!exists) {
        return knex.schema.createTable("Creature", table => {
            table.increments("id").primary();
            table.string("name");
            table.integer("sprite");
        }).then(() => console.log("Table 'Creature' created"));
    }
}).catch(err => {
    console.error("Table creation error:", err);
});

module.exports = knex;
