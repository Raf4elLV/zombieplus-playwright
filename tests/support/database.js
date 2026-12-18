const { Pool } = require('pg')

const DbConfig = {
    user: 'neondb_owner',
    host: 'ep-fancy-surf-b655cf5f-pooler.c-2.sa-east-1.aws.neon.tech',
    database: 'neondb',
    password: 'npg_18yjZAoaeBOl',
    port: 5432,
    ssl: true
}

export async function executeSQL(sqlScript) {

    try {
        const pool = new Pool(DbConfig)
        const client = await pool.connect()

        await client.query(sqlScript)
        console.log(result.rows)

    } catch (error) {
        console.log('Erro ao executar SQL' + error)
    }


}