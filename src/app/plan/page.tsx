import { Suspense } from "react";
import Planner from "@/components/Planner";
export default function PlanPage(){return <Suspense fallback={<main className="loading-plan">Preparing your trip planner…</main>}><Planner/></Suspense>}
