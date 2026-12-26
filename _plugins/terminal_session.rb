require 'rouge'

class TerminalSession < Rouge::Lexers::ConsoleLexer
  title 'Terminal session'
  desc 'Commands and their output, with commands of several lines'
  tag 'console'

  def stream_tokens(input, &output)
    @command_continues = false
    super(with_prompts(input), &output)
  end

  # Without any $ there is no output to tell apart, so every line is a command or a comment
  def with_prompts(input)
    if input.match?(/^\$ /)
      input
    else
      input.gsub(/(?<!\\\n)^(?=[^#\n])/, '$ ')
    end
  end

  # Rouge takes a # at the start of a line as the prompt of root, unless comments are allowed
  def allow_comments?
    true
  end

  # Rouge takes the lines that follow a \ as output, unless they start with >
  def process_line(input, &output)
    line = input.check(line_regex)
    continuation = @command_continues && !line.start_with?('>')
    @command_continues = (continuation || prompt_regex.match?(line)) && line.end_with?("\\\n")

    if continuation
      input.scan(line_regex)
      lang_lexer.continue_lex(line, &output)
    else
      super
    end
  end
end
