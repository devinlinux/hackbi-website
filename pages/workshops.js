import {
    Box,
    Container,
    Heading,
    Link,
    ListItem,
    SimpleGrid,
    Stack,
    Table,
    Tbody,
    Td,
    Text,
    Th,
    Thead,
    Tr,
    UnorderedList,
    useColorModeValue,
} from '@chakra-ui/react'
import NextLink from 'next/link'
import Layout from '../components/layouts/article'
import { WorkshopGridItem } from '../components/grid-item'

import { rooms, schedule, workshops } from '../lib/workshops'

const WorkshopLink = ({ workshop }) => (
    <Link
        as={NextLink}
        href={`/workshops/${workshop.id}`}
        color="inherit"
        fontWeight="semibold"
        textDecoration="underline"
    >
        {workshop.title}
    </Link>
)

const Workshops = () => {
    const borderColor = useColorModeValue('blackAlpha.300', 'whiteAlpha.300')
    const headingBackground = useColorModeValue('blackAlpha.100', 'whiteAlpha.100')
    const mutedColor = useColorModeValue('blackAlpha.800', 'whiteAlpha.800')

    return (
        <Layout title="Workshops">
            <Container maxW="container.xl" pb={8}>
                <Heading as="h1" size="lg" mb={5} id="workshop-schedule">
                    Workshop Schedule
                </Heading>

                <Box
                    display={{ base: 'none', lg: 'block' }}
                    borderWidth={1}
                    borderColor={borderColor}
                    borderRadius="lg"
                    overflow="hidden"
                >
                    <Table aria-labelledby="workshop-schedule" variant="simple" size="sm">
                        <Thead bg={headingBackground}>
                            <Tr>
                                <Th scope="col" py={4}>Time</Th>
                                {rooms.map(({ id, label }) => (
                                    <Th key={id} scope="col" py={4}>{label}</Th>
                                ))}
                            </Tr>
                        </Thead>
                        <Tbody>
                            {schedule.map(({ time, sessions }) => (
                                <Tr key={time} _last={{ '& > *': { borderBottom: 0 } }}>
                                    <Td as="th" scope="row" fontWeight="semibold" whiteSpace="nowrap" py={4}>
                                        {time}
                                    </Td>
                                    {rooms.map(({ id }) => (
                                        <Td key={id} py={4}>
                                            {sessions[id] && <WorkshopLink workshop={sessions[id]} />}
                                        </Td>
                                    ))}
                                </Tr>
                            ))}
                        </Tbody>
                    </Table>
                </Box>

                <Stack display={{ base: 'flex', lg: 'none' }} spacing={4}>
                    {schedule.map(({ time, sessions }) => (
                        <Box
                            as="section"
                            key={time}
                            borderWidth={1}
                            borderColor={borderColor}
                            borderRadius="lg"
                            overflow="hidden"
                        >
                            <Heading as="h2" size="sm" bg={headingBackground} px={4} py={3}>
                                {time}
                            </Heading>
                            <UnorderedList styleType="none" m={0} px={4}>
                                {rooms.filter(({ id }) => sessions[id]).map(({ id, label }) => (
                                    <ListItem
                                        key={id}
                                        py={3}
                                        borderBottomWidth={1}
                                        borderColor={borderColor}
                                        _last={{ borderBottomWidth: 0 }}
                                    >
                                        <WorkshopLink workshop={sessions[id]} />
                                        <Text fontSize="sm" color={mutedColor}>{label}</Text>
                                    </ListItem>
                                ))}
                            </UnorderedList>
                        </Box>
                    ))}
                </Stack>

                <Heading as="h2" size="md" mt={9} mb={4}>
                    Workshop Details
                </Heading>
                <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={3}>
                    {workshops.map(({ title, id, logo, photo }) => (
                        <WorkshopGridItem
                            key={id}
                            id={id}
                            title={title}
                            src={photo ?? (logo && `/images/workshops/${logo}.png`)}
                        />
                    ))}
                </SimpleGrid>
            </Container>
        </Layout>
    )
}

export default Workshops
