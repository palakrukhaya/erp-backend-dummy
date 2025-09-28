import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.json({name:'Hono', version: '3.0.0'})
})

export default app


//get post put delete patch options all