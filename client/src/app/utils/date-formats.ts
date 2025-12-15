import moment from 'moment/moment';

const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';

export const formatDate = (datetime: Date) => moment(datetime).format(DATETIME_FORMAT);
