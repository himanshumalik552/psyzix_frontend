import WarningIcon from '@mui/icons-material/Warning';
import { Grid, Typography } from '@mui/material';

interface WarningComponentProps {
    message: string;
    show?: boolean;
}

export default function WarningComponent(props: WarningComponentProps) {
    const { message, show } = props;

    if (show === false) {
        return null;
    }

    return (
        <Grid>
            <WarningIcon />
            <Typography align="justify">
                {message}
            </Typography>
        </Grid>
    );
}
