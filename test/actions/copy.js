import ClipboardActionCopy from '../../src/actions/copy';

describe('ClipboardActionCopy', () => {
  before(() => {
    global.execCommandStub = sinon.stub(document, 'execCommand').returns(true);
    global.input = document.createElement('input');
    global.input.setAttribute('id', 'input');
    global.input.setAttribute('value', 'abc');
    document.body.appendChild(global.input);

    global.paragraph = document.createElement('p');
    global.paragraph.setAttribute('id', 'paragraph');
    global.paragraph.textContent = 'abc';
    document.body.appendChild(global.paragraph);
  });

  after(() => {
    global.execCommandStub.restore();
    document.body.innerHTML = '';
  });

  describe('#selectText', () => {
    it('should select its value based on input target', () => {
      const selectedText = ClipboardActionCopy(
        document.querySelector('#input'),
        {
          container: document.body,
        }
      );

      assert.equal(selectedText, document.querySelector('#input').value);
    });

    it('should select its value based on element target', () => {
      const selectedText = ClipboardActionCopy(
        document.querySelector('#paragraph'),
        {
          container: document.body,
        }
      );

      assert.equal(
        selectedText,
        document.querySelector('#paragraph').textContent
      );
    });

    it('should select its value based on text', () => {
      const text = 'abc';
      const selectedText = ClipboardActionCopy(text, {
        container: document.body,
      });

      assert.equal(selectedText, text);
    });

    it('should select its value in a input number based on text', () => {
      const value = 1;
      document.querySelector('#input').setAttribute('type', 'number');
      document.querySelector('#input').setAttribute('value', value);
      const selectedText = ClipboardActionCopy(
        document.querySelector('#input'),
        {
          container: document.body,
        }
      );

      assert.equal(Number(selectedText), value);
    });
  });

  describe('#command failure', () => {
    beforeEach(() => {
      global.execCommandStub.returns(false);
    });

    afterEach(() => {
      global.execCommandStub.returns(true);
    });

    it('should return an empty string when copying text fails', () => {
      const selectedText = ClipboardActionCopy('abc', {
        container: document.body,
      });

      assert.equal(selectedText, '');
    });

    it('should return an empty string when copying an element fails', () => {
      document.querySelector('#input').setAttribute('type', 'text');
      const selectedText = ClipboardActionCopy(
        document.querySelector('#input'),
        {
          container: document.body,
        }
      );

      assert.equal(selectedText, '');
    });
  });
});
