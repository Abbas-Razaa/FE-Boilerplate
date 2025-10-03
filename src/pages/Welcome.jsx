import { Container, Title, Text, Stack, Button, Group } from '@mantine/core';
import { IconRocket, IconCode, IconPalette } from '@tabler/icons-react';

const Welcome = () => {
  return (
    <Container size="md" py="xl">
      <Stack align="center" gap="xl">
        <Group gap="sm">
          <IconRocket size={48} color="var(--mantine-color-blue-6)" />
          <Title order={1} size="3rem" ta="center" c="blue">
            Frontend Template
          </Title>
        </Group>
        
        <Text size="xl" ta="center" c="dimmed" maw={600}>
          A modern, production-ready React template built with Vite, Mantine UI, 
          React Query, and Tailwind CSS. Perfect for building scalable web applications.
        </Text>

        <Group mt="lg">
          <Button
            leftSection={<IconPalette size={16} />}
            variant="outline"
            size="lg"
            onClick={() => window.open('https://mantine.dev', '_blank')}
          >
            Mantine Docs
          </Button>
        </Group>

        <Text size="sm" ta="center" c="dimmed" mt="xl">
          Ready to start building? Check out the components and pages in the src/ directory.
        </Text>
      </Stack>
    </Container>
  );
};

export default Welcome;
