import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import handlebars from 'express-handlebars'
import path from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import initializePassport from './utils/config.js'
import passport from 'passport'

import viewsRouter from './routes/viewsRouter.js'
import sessionRouter from './routes/sessionRouter.js'
import cartRouter from './routes/cart-router.js'
import productRouter from './routes/product-router.js'
import userRouter from './routes/userRouter.js'

dotenv.config()

const PORT = 8080
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('Error connecting to MongoDB:', error))

app.use(cookieParser(process.env.COOKIE_SIGN))

initializePassport()
app.use(passport.initialize())

app.engine(
  'handlebars',
  handlebars.engine({
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views', 'layouts'),
    runtimeOptions: {
      allowProtoPropertiesByDefault: true,
      allowProtoMethodsByDefault: true,
    },
    helpers: {
      eq: function (a, b) {
        return a === b
      },
    },
  })
)
app.set('view engine', 'handlebars')
app.set('views', path.join(__dirname, 'views'))

app.use('/', viewsRouter)
app.use('/api/sessions', sessionRouter)
app.use('/api/carts', cartRouter)
app.use('/api/products', productRouter)
app.use('/api/users', userRouter)

app.listen(PORT, () => {
  console.log(`Start Server in Port ${PORT}`)
})
