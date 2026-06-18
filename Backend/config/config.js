import dotenv from 'dotenv'

dotenv.config()
const config={
    MongoUri:process.env.MONGODB_URI,
    Jwt_secret:process.env.JWT_TOKEN,
}

export default config