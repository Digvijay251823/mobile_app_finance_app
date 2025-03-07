import React from "react";
import BasicInfo from "./BasicInfoForm";
import EmergencySituation from "./EmergencySituation";
import MentorIntro from "./MentorIntro";
import WelcomeScreen from "./WelcomeScreen";
import JourneyRoad from "./JourneyRoad";

export const introRoutes = [
    { index: 1, name: "", component: () => <MentorIntro /> },
    { index: 2, name: "", component: () => <WelcomeScreen /> },
    // { index: 3, name: "", component: () => <JourneyRoad /> },
    { index: 4, name: "", component: () => <EmergencySituation /> },
]