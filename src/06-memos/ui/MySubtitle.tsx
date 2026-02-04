import React from "react";

interface Props {
    subTitle: string;
    callMyAPI: () => void
}

export const MySubtitle = React.memo(({subTitle, callMyAPI}: Props) => {
    console.log("My Subtitle re-render")
  return (
    <>
        <h6 className="text-2xl font-bold">{subTitle}</h6>

        <button className="bg-indigo-500 text-white px-2 py-4 rounded-md" onClick={callMyAPI} >llamar a funcion</button>
    </>
  )
})
