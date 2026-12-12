import select from 'select';
import command from '../common/command';

/**
 * Cut action wrapper.
 * @param {String|HTMLElement} target
 * @return {String}
 */
const ClipboardActionCut = (target) => {
  const selectedText = select(target);
  const succeeded = command('cut');
  return succeeded ? selectedText : '';
};

export default ClipboardActionCut;
