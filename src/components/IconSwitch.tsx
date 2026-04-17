type IconSwitchProps = {
  icon: 'view_list' | 'view_module';
  onSwitch: () => void;
};

const IconSwitch = ({ icon, onSwitch }: IconSwitchProps) => {
  return (
    <span className={`icon-switch material-icons ${icon}`} onClick={onSwitch}>
      {icon}
    </span>
  );
};

export default IconSwitch;
