import { LEVEL_COLORS } from '../../constants';
import { getLevelInfo } from '../../utils/helpers';

const LevelBadge = ({ level, showIcon = true }) => {
  const { label, icon } = getLevelInfo(level);
  const colors = LEVEL_COLORS[level] || LEVEL_COLORS.fresher;

  return (
    <span className={`badge ${colors.bg} ${colors.text} border ${colors.border}`}>
      {showIcon && icon} {label}
    </span>
  );
};

export default LevelBadge;
