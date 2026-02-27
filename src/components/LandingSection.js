import React from "react";
import { Avatar, Heading, VStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";

const greeting = "Hello, I am Pete!";
const bio = "A frontend developer specialised in React";

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#2A4365"
  >
    <VStack spacing={8}>
      <Avatar src="https://i.pravatar.cc/150?img=7" size="2xl" />
      <VStack spacing={4}>
        <Heading as="h4" size="md">{greeting}</Heading>
        <Heading as="h1" size="2xl">{bio}</Heading>
      </VStack>
    </VStack>
  </FullScreenSection>
);

export default LandingSection;
