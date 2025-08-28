import React, { useEffect, useState } from "react"
export default function About() {
    const [text, setText] = useState("loading...");

    useEffect(() => {
        fetch("/about.txt")
            .then((res) => res.text())
            .then(setText)
            .catch((err) => setText("can't load about me page"))
    })
    return (<><h1>{text}</h1></>)
}