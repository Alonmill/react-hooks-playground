import { useCallback, useState } from "react"
import { MyTitle } from "./ui/MyTitle"
import { MySubtitle } from "./ui/MySubtitle";

export const MemoHook = () => {
    const [title, setTitle] = useState("hola");
    const [subTitle, setSubTitle] = useState("Mundo");

    const handleMyAPICall = useCallback(() => {
        console.log("LLamar a API", subTitle)
    }, [subTitle])

    return (
    <div className="bg-gradient flex flex-col gap-4">
        <h1 className="text-2xl font-thin text-white">MemoApp</h1>

        <MyTitle title={title} />
        <MySubtitle subTitle={subTitle} callMyAPI={handleMyAPICall}/>

        <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer" onClick={() => setTitle("Hello, " + new Date().getTime())}> Cambiar titulo</button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer" onClick={() => setSubTitle("World, ")}>Cambiar subtitulo</button>
    </div>
  )
}
