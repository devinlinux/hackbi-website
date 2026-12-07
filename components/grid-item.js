import NextLink from 'next/link'
import { Box, Text, Link, LinkBox, LinkOverlay, Image, useColorModeValue } from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'
import { Global } from '@emotion/react'

export const GridItem = ({ href, title, thumbnail }) => (
    <Box w="100%" textAlign="center">
        <LinkBox cursor="pointer">
            <Image
                src={thumbnail}
                alt={title}
                className="grid-item-thumbnail"
                loading="lazy"
            />
            <LinkOverlay href={href} target="_blank">
                <Text mt={2}>{title}</Text>
            </LinkOverlay>
        </LinkBox>
    </Box>
)

export const WorkshopGridItem = ({
    category = 'workshops',
    id,
    title,
    src,
}) => {
    const borderColor = useColorModeValue('blackAlpha.300', 'whiteAlpha.300')
    const hoverBackground = useColorModeValue('blackAlpha.100', 'whiteAlpha.100')

    return (
        <Link
            as={NextLink}
            href={`/${category}/${id}`}
            display="flex"
            alignItems="center"
            gap={3}
            minH={16}
            px={3}
            py={2}
            color="inherit"
            borderWidth={1}
            borderColor={borderColor}
            borderRadius="lg"
            _hover={{ bg: hoverBackground, textDecoration: 'underline' }}
        >
            {src && (
                <Box
                    display="grid"
                    placeItems="center"
                    boxSize={12}
                    flexShrink={0}
                    bg="white"
                    borderRadius="md"
                    p={1}
                >
                    <Image src={src} alt="" boxSize="full" objectFit="contain" loading="lazy" />
                </Box>
            )}
            <Text flex={1} fontWeight="medium">{title}</Text>
            <ChevronRightIcon aria-hidden="true" boxSize={5} />
        </Link>
    )
}

export const GridItemStyle = () => (
    <Global
        styles={`
            .grid-item-thumbnail {
            border-radius: 12px;
        }
    `}
    />
)
