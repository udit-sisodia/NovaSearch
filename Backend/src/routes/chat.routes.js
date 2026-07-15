import {Router} from "express"
import { deleteChat, getMessages, sendMessage } from "../controllers/chat.controller.js"
import {authUser} from "../middlewares/auth.middleware.js"
import { getChats } from "../controllers/chat.controller.js"
const chatRouter=Router()


chatRouter.post("/message",authUser,sendMessage)

chatRouter.get("/",authUser,getChats)

chatRouter.get("/:chatId/messages",authUser,getMessages)

chatRouter.delete("/delete/:chatId",authUser,deleteChat)


export default chatRouter