import { Container } from '@chakra-ui/react'
import Layout from '../../components/layouts/article'
import Paragraph from '../../components/paragraph'
import { Title } from '../../components/workshop'
import { workshops, workshopsById } from '../../lib/workshops'

export const getStaticPaths = () => ({
    paths: workshops
        .filter(workshop => workshop.description)
        .map(({ id }) => ({ params: { workshop: id } })),
    fallback: false,
})

export const getStaticProps = ({ params }) => ({
    props: { workshop: workshopsById[params.workshop] },
})

const WorkshopDetails = ({ workshop }) => (
    <Layout title={workshop.title}>
        <Container>
            <Title workshop={workshop} />
            <Paragraph>{workshop.description}</Paragraph>
        </Container>
    </Layout>
)

export default WorkshopDetails
