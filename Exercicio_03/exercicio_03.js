let archive = Number(prompt("How many GBs do you want to download?: "))
let Mbps = Number(prompt("What's your internet speed in Mbps?:  "))

const total_seconds = (archive * 8192)/Mbps
const time_in_minutes = Math.floor(total_seconds/60)
const time_in_seconds = Math.round(total_seconds % 60)

alert(`Your dispositive will take until ${time_in_minutes}minutes and ${time_in_seconds} to dowload your acrchive.`)
