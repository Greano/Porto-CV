import PageClient from "@/components/page-client"
import { getWaveforms } from "@/lib/audio-waveforms"
import { selectedWork } from "@/lib/portfolio"

export const metadata = {
  title: "Dipo Muhammad Pratomo | Portfolio",
  description: "Gameplay programmer & audio designer",
}

export default async function Page() {
  const waveforms = await getWaveforms(selectedWork.map(({ project }) => project))
  return <PageClient waveforms={waveforms} />
}
