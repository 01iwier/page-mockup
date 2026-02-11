import {
  Box,
  Flex,
  Heading,
  Button,
  HStack,
  IconButton,
  Text,
  VStack,
  useDisclosure,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  SimpleGrid,
  Divider,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";

export default function App() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Flex direction="column" minH="100vh">
      {/* Top Navigation */}
      <Flex
        as="header"
        bg="teal.500"
        color="white"
        p={4}
        justify="space-between"
        align="center"
      >
        <Heading size="md">GradSuccess</Heading>

        {/* Desktop links */}
        <HStack spacing={4} display={{ base: "none", md: "flex" }}>
          <Button variant="ghost" color="white" _hover={{ bg: "teal.600" }}>
            Home
          </Button>
          <Button variant="ghost" color="white" _hover={{ bg: "teal.600" }}>
            Features
          </Button>
          <Button variant="ghost" color="white" _hover={{ bg: "teal.600" }}>
            About
          </Button>
          <Button variant="ghost" color="white" _hover={{ bg: "teal.600" }}>
            Contact
          </Button>
        </HStack>

        {/* Mobile burger menu */}
        <IconButton
          icon={<HamburgerIcon />}
          aria-label="Open menu"
          display={{ base: "inline-flex", md: "none" }}
          onClick={onOpen}
        />
      </Flex>

      {/* Mobile Sidebar Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Menu</DrawerHeader>
          <DrawerBody>
            <VStack align="start" spacing={4}>
              <Button variant="ghost" w="100%">
                Home
              </Button>
              <Button variant="ghost" w="100%">
                Features
              </Button>
              <Button variant="ghost" w="100%">
                About
              </Button>
              <Button variant="ghost" w="100%">
                Contact
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Hero Section */}
      <Flex
        as="section"
        direction="column"
        align="center"
        justify="center"
        textAlign="center"
        bg="teal.100"
        py={16}
        px={4}
      >
        <Heading size="2xl" mb={4}>
          Ace Your Assessment Center
        </Heading>
        <Text fontSize="lg" mb={6}>
          Practical exercises, expert tips, and structured guidance to help
          new graduates perform at their best.
        </Text>
        <Button colorScheme="teal" size="lg">
          Get Started
        </Button>
      </Flex>

      {/* Features Section */}
      <Box as="section" flex="1" py={16} px={8}>
        <Heading textAlign="center" mb={8}>
          How We Help
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
          <Box p={6} bg="white" shadow="md" borderRadius="md">
            <Heading size="md" mb={2}>
              Mock Exercises
            </Heading>
            <Text>
              Practice real assessment center exercises to build confidence
              and skill.
            </Text>
          </Box>
          <Box p={6} bg="white" shadow="md" borderRadius="md">
            <Heading size="md" mb={2}>
              Expert Tips
            </Heading>
            <Text>
              Learn insider strategies from professionals who’ve run
              assessment centers.
            </Text>
          </Box>
          <Box p={6} bg="white" shadow="md" borderRadius="md">
            <Heading size="md" mb={2}>
              Personalized Feedback
            </Heading>
            <Text>
              Receive actionable feedback to improve your performance
              quickly.
            </Text>
          </Box>
        </SimpleGrid>
      </Box>

      <Divider />

      {/* Footer */}
      <Box as="footer" bg="teal.500" color="white" py={6} px={8} mt="auto">
        <Flex direction={{ base: "column", md: "row" }} justify="space-between">
          <Text>© 2026 GradSuccess. All rights reserved.</Text>
          <HStack spacing={4} mt={{ base: 4, md: 0 }}>
            <Button variant="ghost" color="white" _hover={{ bg: "teal.600" }}>
              Privacy
            </Button>
            <Button variant="ghost" color="white" _hover={{ bg: "teal.600" }}>
              Terms
            </Button>
            <Button variant="ghost" color="white" _hover={{ bg: "teal.600" }}>
              Contact
            </Button>
          </HStack>
        </Flex>
      </Box>
    </Flex>
  );
}
