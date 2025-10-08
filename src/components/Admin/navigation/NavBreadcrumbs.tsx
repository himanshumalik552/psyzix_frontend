import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack, { type StackProps } from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { useContext, type JSX } from 'react';
import { AppContext } from '../../../App';

const StyledStack = styled(Stack)<StackProps>(({ theme }) => ({
    marginLeft: theme.spacing(1),
    marginTop: theme.spacing(1.5),
    '& .MuiLink-root': {
        cursor: 'pointer',
    }
}));

export default function NavBreadcrumbs() {

    const appContext = useContext(AppContext);
    const { state, dispatch } = appContext;
    const { selectedPage,} = state;

    const handleHome = () => {
        dispatch({ type: "setSelectedPage", value: "dashboard" });
    }


    const breadcrumbs: JSX.Element[] = []

    if (selectedPage && selectedPage !== "dashboard") {
        breadcrumbs.push(
            <Link key="1" underline="hover" color="primary" onClick={handleHome}>
                All basins
            </Link>
        )
    }

    return (
        <StyledStack spacing={2}>
            <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                aria-label="breadcrumb"
            >
                {breadcrumbs}
            </Breadcrumbs>
        </StyledStack>
    );
}