/*:
 * @target MZ
 * @plugindesc Removes Guard, Item (battle), map touch, menu button, and general options. Forces Always Dash off.
 */
(() => {
  // Remove Guard and Item from battle commands
  Window_ActorCommand.prototype.addGuardCommand = function () {};
  Window_ActorCommand.prototype.addItemCommand = function () {};

  // Disable click/tap movement and the on-screen menu button
  Scene_Map.prototype.isMapTouchOk = function () {
    return false;
  };
  Scene_Map.prototype.createMenuButton = function () {};

  // Hide Always Dash, Command Remember and Touch UI from Options
  Window_Options.prototype.addGeneralOptions = function () {};

  // Force Always Dash to off
  const _ConfigManager_applyData = ConfigManager.applyData;
  ConfigManager.applyData = function (config) {
    _ConfigManager_applyData.call(this, config);
    this.alwaysDash = false;
  };
  Game_Player.prototype.isDashButtonPressed = function () {
    return false;
  };
  // block dashing completely (including holding Shift).
})();
