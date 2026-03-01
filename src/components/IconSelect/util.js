import * as eleIcons from '@/components/icons';
/** ele-admin-plus 的图标全局安装的前缀 */
const eleIconPrefix = 'IconPro';

/**
 * 获取全部图标数据
 */
export function getIconData() {
  const iconData = {};
  Object.keys(eleIcons).forEach((key) => {
    iconData[`${eleIconPrefix}${key}`] = eleIcons[key];
  });
  return iconData;
}

/**
 * 图标组件全局安装
 */
export const iconsInstaller = {
  install(app) {
    const iconData = getIconData();
    Object.keys(iconData).forEach((key) => {
      app.component(key, iconData[key]);
    });
  }
};

/**
 * 获取图标下拉选择器数据
 */
export function getIconSelectData() {
  const iconNames = Object.keys(getIconData());
  const proIconNames = iconNames.filter((name) =>
    name.startsWith(eleIconPrefix)
  );
  return [
    {
      title: 'EleAdminPlus',
      children: [
        {
          title: '线框风格',
          icons: proIconNames.filter((name) => !name.endsWith('Filled'))
        },
        {
          title: '实底风格',
          icons: proIconNames.filter((name) => name.endsWith('Filled'))
        }
      ]
    }
  ];
}
