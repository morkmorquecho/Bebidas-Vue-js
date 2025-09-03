import { openrouter } from "@/lib/ia"
import { streamText } from "ai"

export default {
    async generarRecetaApi(mensaje) {
        const res = streamText({
            model: openrouter('openai/gpt-oss-20b:free'),
            prompt: mensaje
        })
        return res.textStream
    }

}