import NextLink from 'next/link'
import { Heading, Box, Link, Badge, Text } from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'

export const Title = ({ children, workshop }) => (
    <Box>
        <Link as={NextLink} href="/workshops">
            Workshops
        </Link>
        <span>
            {' '}
            <ChevronRightIcon />{' '}
        </span>
        <Heading display="inline-block" as="h3" fontSize={20} mb={workshop ? 1 : 4}>
            {workshop?.title ?? children}
        </Heading>
        {workshop && (
            <Text fontSize="sm" mb={4}>
                <Text as="span" fontWeight="semibold">Hosted by</Text>{' '}
                {workshop.presenters}
            </Text>
        )}
    </Box>
)

export const Meta = ({ children }) => (
    <Badge colorScheme="green" mr={2}>
        {children}
    </Badge>
)