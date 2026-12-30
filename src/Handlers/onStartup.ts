import { ExtensionContext } from 'vscode';
import { State } from './State';
import { onTokenColorsChanged } from './onTokenColorsChanged';
import { onWalColorsChanged } from './onWalColorsChanged';
import { generateColorTheme, generateTokenColors } from '../ThemeGenerator';
import { fetchWalColors, persistTheme } from './utils';

export const onStartup = async (ctx: ExtensionContext) => {
  const state = new State(ctx);
  const walColors = await fetchWalColors();

  state.walColorTheme = generateColorTheme(walColors);
  state.tokenColors = generateTokenColors(walColors);

  await persistTheme(state);

  return {
    onTokenColorsChanged: onTokenColorsChanged(state),
    onWalColorsChanged: onWalColorsChanged(state),
  };
};
