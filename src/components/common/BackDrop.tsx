import { Backdrop, CircularProgress } from '@mui/material';

interface BackDropProps {
    open: boolean;
}

export default function BackDrop(props: BackDropProps) {
    const { open } = props;

    return (
        <Backdrop open={open}>
            <CircularProgress color="inherit" />
        </Backdrop>
    );
}
