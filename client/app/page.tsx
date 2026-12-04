"use client";
import { useEffect, useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const POSE_API = "https://yoga-api-nzy4.onrender.com/v1";

type ServerHello = { message: string; database: string };
type ErrorResult = { error: string };
type Pose = {
  id: number;
  english_name: string;
  sanskrit_name_adapted: string;
  sanskrit_name: string;
  translation_name: string;
  pose_description: string;
  pose_benefits: string;
  url_svg: string;
  url_png: string;
  url_svg_alt: string;
};

export default function Home() {
  const [server, setServer] = useState<ServerHello | ErrorResult | null>(null);
  const [pose, setPose] = useState<Pose | ErrorResult | null>(null);

  useEffect(() => {
    axios
      .get(`${HTTP_SERVER}/api/hello`)
      .then((response) => setServer(response.data))
      .catch((error) => setServer({ error: error.message }));
    axios
      .get(`${POSE_API}/poses?id=5`)
      .then((response) => setPose(response.data))
      .catch((error) => setPose({ error: error.message }));
  }, []);

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-semibold">Renew Yoga: Phase 0 check</h1>
      <section>
        <h2 className="font-semibold">Server</h2>
        <pre>{JSON.stringify(server, null, 2)}</pre>
      </section>
      <section>
        <h2 className="font-semibold">Pose API (pose 5)</h2>
        <pre className="whitespace-pre-wrap">
          {JSON.stringify(pose, null, 2)}
        </pre>
      </section>
    </main>
  );
}
